import { createServer, loadEnv } from "vite";
import { readFile, mkdir, writeFile } from "node:fs/promises";
import React from "react";
import { renderToString } from "react-dom/server";
import { seoConfig } from "./seo-config.mjs";
import { aliases } from "../src/routes.js";
const server = await createServer({
  configFile: false,
  mode: "production",
  server: { middlewareMode: true, hmr: false, watch: null },
  appType: "custom",
  optimizeDeps: { noDiscovery: true },
});
const escape = (value) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
const env = { ...loadEnv("production", process.cwd(), ""), ...process.env };
const { site, indexPublic, isIndexable } = seoConfig(env);
try {
  const { App, routes, resolve } = await server.ssrLoadModule("/src/App.jsx");
  const base = await readFile("dist/index.html", "utf8");
  const seen = new Set();
  for (const path of routes) {
    const { lang, seo, intro, missing } = resolve(path);
    const html = renderToString(React.createElement(App, { path }));
    if (missing || !html.includes("<h1>") || seen.has(path) || !intro)
      throw Error(path);
    seen.add(path);
    for (const [, link] of html.matchAll(/href="(\/[^"]*)"/g)) {
      if (!routes.includes(link) && !link.endsWith(".csv"))
        throw Error(path + " -> " + link);
    }
    const indexable = isIndexable(path);
    const alternatives = indexable && site
      ? ["de", "en", "zh"].map((locale) => {
          const alternate = path.replace(/^\/(de|en|zh)/, "/" + locale);
          return '<link rel="alternate" hreflang="' + (locale === "zh" ? "zh-Hant" : locale) + '" href="' + escape(site + alternate) + '"/>';
        }).join("")
      : "";
    const social = [
      '<meta property="og:type" content="website"/>',
      '<meta property="og:title" content="' + escape(seo) + '"/>',
      '<meta property="og:description" content="' + escape(intro) + '"/>',
      '<meta property="og:url" content="' + escape(site + path) + '"/>',
      '<meta property="og:image" content="' + escape(site + '/assets/hero-hardware.webp') + '"/>',
    ].join("");
    const doc = base
      .replace("</head>", () => indexable ? "</head>" : '<meta name="robots" content="noindex,follow"/></head>')
      .replace("</head>", () => site
        ? '<link rel="canonical" href="' + escape(site + path) + '"/>' + alternatives + social + "</head>"
        : "</head>")
      .replace('lang="de"', 'lang="' + (lang === "zh" ? "zh-Hant" : lang) + '"')
      .replace(/<title>.*?<\/title>/, "<title>" + escape(seo) + "</title>")
      .replace(
        /<meta name="description"[^>]*>/,
        '<meta name="description" content="' + escape(intro) + '"/>',
      )
      .replace(
        '<div id="root"></div>',
        () => '<div id="root" data-page="' + path + '">' + html + "</div>",
      );
    if (!doc.includes("<main>")) throw Error("Root mismatch");
    await mkdir("dist" + path, { recursive: true });
    await writeFile("dist" + path + "/index.html", doc);

  }
  // Fallback redirects for ordinary static hosting. Vercel uses HTTP redirects.
  for (const [from,to] of Object.entries({"/":"/de",...aliases})) {
    if (!seen.has(to)) throw Error("Invalid alias target " + to);
    const folder = "dist" + (from === "/" ? "" : from);
    await mkdir(folder,{recursive:true});
    await writeFile(folder+"/index.html",'<!doctype html><html lang="de"><head><meta charset="utf-8"><meta name="robots" content="noindex,follow"><meta http-equiv="refresh" content="0;url='+escape(to)+'"><link rel="canonical" href="'+escape(site+to)+'"><title>Morventic Remarketing</title></head><body><a href="'+escape(to)+'">Morventic Remarketing</a></body></html>');
  }
  const entries = [...seen].filter(isIndexable).map(path => "<url><loc>" + escape(site + path) + "</loc></url>").join("");
  await writeFile("dist/sitemap.xml", '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + entries + "</urlset>");
  await writeFile("dist/robots.txt", "User-agent: *\nAllow: /\n" + (indexPublic ? "Sitemap: " + site + "/sitemap.xml\n" : ""));
  console.log(seen.size, "pages rendered and internal routes checked");
} finally {
  await server.close();
}
