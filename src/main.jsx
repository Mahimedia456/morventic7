import { normalizeRoute } from "./routes";
import React from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import "@fontsource-variable/dm-sans";
import "@fontsource/barlow-condensed/latin-800.css";
import "@fontsource/barlow-condensed/latin-700.css";
import "./styles.css";
import "./enterprise.css";
import "./final.css";
import "./brand-theme.css";
import { App, resolve } from "./App";
const path = normalizeRoute(location.pathname);
if (path !== location.pathname.replace(/\/+$/, "")) history.replaceState(null, "", path + location.search + location.hash);
const ctx = resolve(path);
document.documentElement.lang = ctx.lang === "zh" ? "zh-Hant" : ctx.lang;
document.title = ctx.seo;
document.querySelector("meta[name=description]").content =
  ctx.intro || ctx.title;
const root = document.getElementById("root");
const app = <App path={path} />;
if (
  root.hasChildNodes() &&
  root.dataset.page === (path.replace(/\/+$/, "") || "/de")
)
  hydrateRoot(root, app);
else createRoot(root).render(app);
if (location.hash)
  requestAnimationFrame(() =>
    document.getElementById(location.hash.slice(1))?.scrollIntoView(),
  );

if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
 const observer = new IntersectionObserver(entries => entries.forEach(({target,isIntersecting})=>{
   if(isIntersecting){target.classList.add("entered");observer.unobserve(target)}
 }), {rootMargin:"0px 0px -4% 0px"});
 document.querySelectorAll(".product-card,.section-head,.brief,.story-content,.process-cell,.columns article,.carousel-card,.carousel-heading,.faq-item,.service-row,.trade-pair a").forEach(el=>observer.observe(el));
}
