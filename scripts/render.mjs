import { createServer, loadEnv } from "vite";
import { readFile, mkdir, writeFile } from "node:fs/promises";
import React from "react";
import { renderToString } from "react-dom/server";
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
const env = loadEnv("production", process.cwd(), "");
const site = process.env.SITE_URL || env.SITE_URL || "";
if (site && !/^https:\/\/[a-z0-9.-]+(?::\d+)?$/i.test(site))
  throw Error("SITE_URL must be an HTTPS origin without a path");
try {
  const { App, routes, resolve } = await server.ssrLoadModule("/src/App.jsx");
  const approved = env.VITE_LIVE_FORMS==="true" && env.LEGAL_REVIEWED==="true" && env.BUSINESS_REVIEWED==="true" && env.CERTIFICATE_REVIEWED==="true" && env.VITE_OWNER && env.VITE_ADDRESS;
  let base = await readFile("dist/index.html", "utf8");
  if(!approved)base=base.replace("</head>",'<meta name="robots" content="noindex,follow"/></head>');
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
    const alternatives = site
      ? ["de", "en", "zh"].map((locale) => {
          const alternate = path.replace(/^\/(de|en|zh)/, "/" + locale);
          return '<link rel="alternate" hreflang="' + (locale === "zh" ? "zh-Hant" : locale) + '" href="' + escape(site + alternate) + '"/>';
        }).join("")
      : "";
    const doc = base
      .replace("</head>", () => site
        ? '<link rel="canonical" href="' + escape(site + path) + '"/>' + alternatives + "</head>"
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
    if (path === "/de") await writeFile("dist/index.html", doc);
  }
  if (site && approved) {
    const entries = [...seen].map(path => "<url><loc>" + escape(site + path) + "</loc></url>").join("");
    await writeFile("dist/sitemap.xml", '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + entries + "</urlset>");
    await writeFile("dist/robots.txt", "User-agent: *\nAllow: /\nSitemap: " + site + "/sitemap.xml\n");
  }
  console.log(seen.size, "pages rendered and internal routes checked");
} finally {
  await server.close();
}
