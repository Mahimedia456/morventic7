// Runtime search engine. Business content is read exclusively from the editable
// public knowledge JSON; the browser never sends visitor questions to a server.
export const locales=["de","en","zh"];
export const KNOWLEDGE_URL="/knowledge/morventic-knowledge.json";
const normalize = s => String(s??"").normalize("NFKD").replace(/\p{M}/gu,"").toLowerCase().replace(/ß/g,"ss").replace(/[^\p{L}\p{N}]+/gu," ").trim();
const chinese=/[\p{Script=Han}]/u;
const matches=(q,p)=>chinese.test(p)?q.includes(p):(" "+q+" ").includes(" "+p+" ");
const scoreAlias=p=>chinese.test(p)?3+Math.min(9,p.length*1.75):4+Math.min(9,(p.split(" ").length-1)*3+(p.length>=8?2:0));
const lookup=(q,phrases)=>Math.max(0,...phrases.filter(p=>matches(q,p)).map(scoreAlias));
const stop=new Set("a an the is are was do does did you your i me my our we can could would should please what which how where when of for to in with on and or from it about tell more der die das dem den des ein eine einen ich sie wir ihr uns du wie was wo welche welcher werden ist sind und oder auf mit von im fur zu bei konnen kann bitte uber mehr".split(" "));
const nonempty=v=>typeof v==="string"&&v.trim().length>0;
const localized=v=>v&&locales.every(l=>nonempty(v[l]));
const permittedLink=href=>typeof href==="string"&&(/^(?:\/(?!\/)[a-z0-9][a-z0-9\/_.#-]*|mailto:[a-z0-9._%+-]+@[a-z0-9.-]+|https:\/\/wa\.me\/\d+)$/i.test(href));
function check(condition,label){if(!condition)throw Error("Invalid knowledge JSON: "+label);}
const validLinks=links=>links&&locales.every(l=>Array.isArray(links[l])&&links[l].every(a=>a&&nonempty(a.label)&&permittedLink(a.href)));
const validSection=s=>s&&nonempty(s.heading)&&nonempty(s.text);
export function validateKnowledge(data){
 check(data?.schemaVersion===1,"schemaVersion");
 check(data.defaultLocale==="de"&&Array.isArray(data.languages)&&locales.every(l=>data.languages.includes(l)),"languages");
 check(Number.isInteger(data.quantityHintBelow)&&data.quantityHintBelow>=0,"quantityHintBelow");
 check(localized(data.fallback)&&localized(data.greeting)&&localized(data.thanks),"localized fallback messages");
 check(validLinks(data.contactLinks)&&locales.every(l=>data.contactLinks[l].length),"contact links");
 check(Array.isArray(data.topics)&&data.topics.length>0&&data.topics.length<=2000,"topics");
 const ids=new Set();
 for(const t of data.topics){
  check(t&&typeof t.id==="string"&&/^[a-z0-9-]+$/.test(t.id)&&!ids.has(t.id),"unique topic id");
  ids.add(t.id);
  check(["general","products","services"].includes(t.group),"group "+t.id);
  check(localized(t.title)&&localized(t.answer),"translations "+t.id);
  check(Array.isArray(t.keywords)&&t.keywords.every(nonempty),"keywords "+t.id);
  check(t.priority===undefined||Number.isFinite(t.priority)&&Math.abs(t.priority)<=20,"priority "+t.id);
  check(validLinks(t.links),"links "+t.id);
  if(t.sections!==undefined)check(locales.every(l=>Array.isArray(t.sections[l])&&t.sections[l].every(validSection)),"sections "+t.id);
  if(t.note!==undefined)check(localized(t.note),"note "+t.id);
  if(t.defaultSections!==undefined)check(Number.isInteger(t.defaultSections)&&t.defaultSections>=0&&t.defaultSections<=3,"defaultSections "+t.id);
 }
 check(Array.isArray(data.suggestedTopics)&&data.suggestedTopics.every(id=>ids.has(id)),"suggested topics");
 check(Array.isArray(data.pages)&&data.pages.length>0&&data.pages.length<=1000,"pages");
 const paths=new Set();
 for(const p of data.pages){
  check(p&&locales.includes(p.language)&&nonempty(p.path)&&permittedLink(p.path)&&p.path.startsWith("/"+p.language)&&!paths.has(p.path),"page route");
  paths.add(p.path);
  check(nonempty(p.title)&&nonempty(p.description)&&Array.isArray(p.sections)&&p.sections.every(validSection),"page content "+p.path);
 }
 return data;
}
function tokens(text){
 const n=normalize(text), result=n.split(" ").filter(w=>w.length>2&&!stop.has(w)&&!chinese.test(w));
 for(const chunk of n.match(/\p{Script=Han}+/gu)||[])for(let i=0;i<chunk.length-1;i++)result.push(chunk.slice(i,i+2));
 return [...new Set(result)];
}
const sentence=(...parts)=>parts.filter(Boolean).join("\n\n");
function relevant(q,rows,defaultCount=1){
 const query=tokens(q);
 const scored=rows.map((s,index)=>({index,text:s.text,score:query.reduce((n,w)=>n+(normalize(s.heading).includes(w)?3:normalize(s.text).includes(w)?1:0),0)})).sort((a,b)=>b.score-a.score||a.index-b.index);
 const found=scored.filter(s=>s.score>=2).slice(0,2);
 return (found.length?found:rows.slice(0,defaultCount)).map(s=>s.text);
}
// Conservative fallback search of actual website sections. Multiple meaningful
// terms must match a section; unknown or ambiguous questions are not fabricated.
function pageMatch(data,l,q){
 const query=tokens(q);
 if(query.length<2)return null;
 const candidates=[];
 for(const p of data.pages.filter(p=>p.language===l)){
  for(const s of [{heading:p.title,text:p.description},...p.sections]){
   const h=normalize(s.heading), body=normalize(s.text);
   const headingHits=query.filter(w=>h.includes(w)).length;
   const bodyHits=query.filter(w=>h.includes(w)||body.includes(w)).length;
   if(bodyHits<2||bodyHits/query.length<0.65||(!headingHits&&bodyHits<3))continue;
   candidates.push({p,s,score:headingHits*4+bodyHits*2+bodyHits/query.length});
  }
 }
 candidates.sort((a,b)=>b.score-a.score||a.s.text.length-b.s.text.length);
 if(!candidates.length)return null;
 const {p,s}=candidates[0];
 // Keep the public passage intact rather than inventing an answer.
 return {ids:[],text:sentence(s.heading,s.text),links:[{href:p.path,label:p.title},data.contactLinks[l][0]],related:data.suggestedTopics.slice(0,5),fallback:false,source:"page"};
}
export function createAssistantKnowledge(input){
 const data=validateKnowledge(input);
 const records=data.topics.map(t=>({...t,keys:[...new Set([...t.keywords,...Object.values(t.title)].map(normalize).filter(Boolean))]}));
 const byId=new Map(records.map(r=>[r.id,r]));
 const allProductIds=records.filter(r=>r.group==="products").map(r=>r.id);
 const allServiceIds=records.filter(r=>r.group==="services").map(r=>r.id);
 const productIds=new Set(allProductIds), serviceIds=new Set(allServiceIds);
 const topicIds=records.map(r=>r.id);
 const suggestedIds=data.suggestedTopics;
 const topicLabel=(lang,id)=>byId.get(id)?.title[lang]||id;
 const answerFor=(r,l,q)=>sentence(r.answer[l],...(r.sections?relevant(q,r.sections[l],r.defaultSections??1):[]),r.note?.[l]);
 function answerQuestion(lang,input="",forcedTopic=null,previousTopic=null){
  const l=locales.includes(lang)?lang:data.defaultLocale;
  const q=normalize(String(input).slice(0,400));
  let top=[];
  if(byId.has(forcedTopic))top=[byId.get(forcedTopic)];
  else if(q){
   const numericQuantity=(q.match(/\d+/g)||[]).some(n=>Number(n)>0&&Number(n)<data.quantityHintBelow) && /(?:can|accept|order|buy|sell|purchase|kann|mochte|bestellen|kaufen|verkaufen|可以|能否|購買|购买|賣|卖|件|台|臺)/.test(q)&&!/(?:price|cost|preis|kosten|價格|价格|報價|报价)/.test(q);
   const ranked=records.map(r=>({r,score:lookup(q,r.keys)+(r.id==="quantity"&&numericQuantity?12:0)})).filter(x=>x.score>0).map(x=>({...x,score:x.score+(x.r.priority||0)})).sort((a,b)=>b.score-a.score);
   if(ranked.length){
    top=[ranked[0].r];
    const first=ranked[0].r.id;
    const second=ranked.slice(1).find(x=>(x.score>=7||(["purchase","sales"].includes(first)&&productIds.has(x.r.id)&&x.score>=4))&&(
     (["quantity","payment"].includes(first)&&["quantity","payment"].includes(x.r.id))||
     (first==="quantity"&&["purchase","sales"].includes(x.r.id))||
     (["purchase","sales"].includes(first)&&productIds.has(x.r.id))||
     (productIds.has(first)&&["purchase","sales"].includes(x.r.id))||
     (first==="office"&&["collection","erasure"].includes(x.r.id))
    ));
    if(second)top.push(second.r);
   }else if(previousTopic&&byId.has(previousTopic)&&/^(more|more details|tell me more|details|mehr|mehr details|genauer|更多|詳細|详细)$/.test(q))top=[byId.get(previousTopic)];
  }
  if(!top.length&&q){
   // Owners can add answer text without having to anticipate every keyword.
   // Require a strong match on distinct meaningful terms before returning it.
   const query=tokens(q);
   if(query.length>=2){
    const contentMatches=records.map(r=>{
     const h=normalize(r.title[l]),b=normalize(r.answer[l]);
     const hit=query.filter(w=>h.includes(w)||b.includes(w)).length;
     const titleHits=query.filter(w=>h.includes(w)).length;
     return {r,hit,titleHits,score:hit*2+titleHits*4};
    }).filter(x=>x.hit>=2&&x.hit/query.length>=0.8&&(x.titleHits>=1||x.hit>=3)).sort((a,b)=>b.score-a.score);
    if(contentMatches.length&&(!contentMatches[1]||contentMatches[0].score>contentMatches[1].score))top=[contentMatches[0].r];
   }
  }
  if(!top.length){
   const greeting=/^(hi|hello|hey|hallo|guten tag|guten morgen|你好|您好|嗨)$/.test(q);
   const thanks=/^(thanks|thank you|danke|vielen dank|謝謝|谢谢)$/.test(q);
   if(!greeting&&!thanks&&q){const match=pageMatch(data,l,q);if(match)return match;}
   const handoff=!greeting&&!thanks;
   const contactOptions=data.contactLinks[l];
   const enquiry=contactOptions.find(a=>a.href==="/"+l+"/contact")||contactOptions[0];
   const wa=contactOptions.find(a=>a.href.startsWith("https://wa.me/"));
   const label={de:"Anfrage senden",en:"Send enquiry",zh:"提交詢價"}[l];
   const links=handoff?[...(wa?[{...wa,label:"WhatsApp"}]:[]),{...enquiry,label}]:[enquiry];
   return {ids:[],text:greeting?data.greeting[l]:thanks?data.thanks[l]:data.fallback[l],links,related:suggestedIds.slice(0,6),fallback:handoff};
  }
  const links=[...new Map(top.flatMap(r=>r.links[l]).map(a=>[a.href,a])).values()];
  const ids=top.map(r=>r.id), primary=ids[0];
  const related=(primary==="products"?allProductIds:primary==="services"?allServiceIds:productIds.has(primary)?["quantity","payment","pricing","purchase","sales"]:primary==="erasure"?["storage","collection","form"]:suggestedIds.filter(id=>!ids.includes(id)).slice(0,5)).filter(id=>byId.has(id));
  return {ids,text:top.map(r=>answerFor(r,l,q)).join("\n\n"),links,related,fallback:false,source:"topic"};
 }
 return {answerQuestion,topicLabel,topicIds,suggestedIds,allProductIds,allServiceIds,data};
}
