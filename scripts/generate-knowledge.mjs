import { createServer } from "vite";
import React from "react";
import { renderToString } from "react-dom/server";
import { readFile, mkdir, writeFile, copyFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { generateTopics, defaults, faqForLocale } from "./knowledge-source.mjs";
import { validateKnowledge } from "../src/assistantKnowledge.js";

const target = new URL("../public/knowledge/morventic-knowledge.json", import.meta.url);
const refresh = process.argv.includes("--refresh");
if (existsSync(target) && !refresh) {
 console.error("Knowledge JSON already exists. Edit it directly; use npm run knowledge:refresh only to regenerate from website content (creates backup).");
 process.exit(1);
}
const decode = s => s.replace(/&(#x[0-9a-f]+|#\d+|amp|quot|apos|lt|gt|nbsp);/gi, (whole, n) => {
 if(n[0]==="#"){const code=n[1].toLowerCase()==="x"?parseInt(n.slice(2),16):Number(n.slice(1));return code>=0&&code<=0x10ffff?String.fromCodePoint(code):whole;}
 return ({amp:"&",quot:'"',apos:"'",lt:"<",gt:">",nbsp:" "})[n]||whole;
});
const plain=s=>decode(s.replace(/<!--[\s\S]*?-->/g,"").replace(/<svg\b[^>]*>[\s\S]*?<\/svg>/gi,"").replace(/<[^>]+>/g," ").replace(/\s+/g," ").trim());
function getSections(html, fallbackHeading) {
 const main=html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1]||"";
 // Exclude controls, graphics, and the repeated enquiry fields; retain public content.
 const clean=main.replace(/<(svg|form|button|select|script|style)\b[^>]*>[\s\S]*?<\/\1>/gi,"").replace(/<div\b[^>]*class="ticker-band"[^>]*>[\s\S]*?<\/div>\s*<\/div>/gi,"");
 let heading=fallbackHeading, paragraphs=[], sections=[];
 const flush=()=>{if(paragraphs.length)sections.push({heading,text:[...new Set(paragraphs)].join("\n\n")});paragraphs=[];};
 for(const m of clean.matchAll(/<(h[1-4]|p|li|dt|dd)\b[^>]*>([\s\S]*?)<\/\1>/gi)){
  const text=plain(m[2]);if(!text)continue;
  if(/^h/.test(m[1])){flush();heading=text;}else paragraphs.push(text);
 }
 flush();
 return sections;
}
const server=await createServer({configFile:false,mode:"production",server:{middlewareMode:true,hmr:false,watch:null},appType:"custom",optimizeDeps:{noDiscovery:true}});
try {
 const {App,routes,resolve}=await server.ssrLoadModule("/src/App.jsx");
 const pages=routes.map(path=>{
  const ctx=resolve(path);
  const sections=getSections(renderToString(React.createElement(App,{path})),ctx.title);
  if(["contact","products","services"].includes(ctx.page)&&!ctx.id){
   const faq=faqForLocale(ctx.lang);
   for(const item of faq)if(!sections.some(s=>s.text===item.text))sections.push(item);
  }
  return {path,language:ctx.lang,title:ctx.title,description:ctx.intro,sections};
 });
 const data={schemaVersion:1,site:"Morventic Remarketing",...defaults,topics:generateTopics(),pages};
 validateKnowledge(data);
 await mkdir(new URL("../public/knowledge/",import.meta.url),{recursive:true});
 if(existsSync(target)){
  const dir=new URL("../.knowledge-backups/",import.meta.url);
  await mkdir(dir,{recursive:true});
  const backup=new URL("morventic-knowledge-"+new Date().toISOString().replace(/[:.]/g,"-")+".json",dir);
  await copyFile(target,backup);
  console.log("Previous editable knowledge preserved:",backup.pathname);
 }
 await writeFile(target,JSON.stringify(data,null,2)+"\n","utf8");
 console.log("KNOWLEDGE_GENERATED",data.topics.length,"topics;",pages.length,"pages;",pages.reduce((sum,p)=>sum+p.sections.length,0),"page sections");
} finally{await server.close();}
