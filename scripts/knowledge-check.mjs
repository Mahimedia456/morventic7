import { readFileSync } from "node:fs";
import { validateKnowledge } from "../src/assistantKnowledge.js";
const data=validateKnowledge(JSON.parse(readFileSync(new URL("../public/knowledge/morventic-knowledge.json",import.meta.url),"utf8")));
console.log("KNOWLEDGE_VALID",data.topics.length,"topics;",data.pages.length,"pages;",data.pages.reduce((n,p)=>n+p.sections.length,0),"sections");
