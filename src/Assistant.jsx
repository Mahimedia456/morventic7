import React, {useEffect, useRef, useState} from "react";
import { MessageSquareText, Send, X, RotateCcw, ArrowUpRight, ChevronDown, Mail, MessageCircle } from "lucide-react";
import { createAssistantKnowledge, KNOWLEDGE_URL, locales } from "./assistantKnowledge.js";
import { contact } from "./contact.js";
import "./assistant.css";

const words = {
 de:{title:"Morventic Assistent",sub:"B2B-Kundenservice",welcome:"Hallo! Wie können wir Ihnen helfen? Fragen Sie zu unseren Produkten, B2B-Leistungen oder Geschäftskonditionen.",label:"Frage eingeben",placeholder:"Ihre Frage zur IT-Hardware …",send:"Senden",close:"Schließen",reset:"Neuer Chat",topics:"Themen entdecken",all:"Alle Themen",hide:"Weniger Themen",more:"Weitere Fragen",direct:"Direkt zum Team",contact:"Anfrage senden",privacy:"Automatisierter Assistent · Bitte keine vertraulichen Daten eingeben.",lang:"Sprache",your:"Sie",assistant:"Morventic",product:"Produktgruppen",services:"B2B-Services",info:"Geschäftsinformationen",limit:"Bitte maximal 400 Zeichen eingeben.",unsupported:""},
 en:{title:"Morventic Assistant",sub:"B2B customer support",welcome:"Hello! How can we help? Ask about products, B2B services or our trading conditions.",label:"Enter your question",placeholder:"Ask about IT hardware …",send:"Send",close:"Close",reset:"New chat",topics:"Explore topics",all:"All topics",hide:"Fewer topics",more:"Related questions",direct:"Contact our team",contact:"Send enquiry",privacy:"Automated assistant · Please do not enter confidential data.",lang:"Language",your:"You",assistant:"Morventic",product:"Product categories",services:"B2B services",info:"Business information",limit:"Please enter up to 400 characters.",unsupported:""},
 zh:{title:"Morventic 助理",sub:"企業客戶服務",welcome:"您好！歡迎詢問產品、企業服務及交易條件。",label:"輸入問題",placeholder:"請詢問 IT 硬體相關問題…",send:"送出",close:"關閉",reset:"新對話",topics:"探索主題",all:"所有主題",hide:"較少主題",more:"相關問題",direct:"聯絡團隊",contact:"提交詢價",privacy:"自動化助理 · 請勿輸入機密資料。",lang:"語言",your:"您",assistant:"Morventic",product:"產品分類",services:"企業服務",info:"商業資訊",limit:"請輸入最多 400 個字元。",unsupported:""}
};
const langLabels={de:"DE",en:"EN",zh:"繁中"};
const statusText={
 de:{loading:"Assistent wird geladen …",error:"Der Chat ist vorübergehend nicht verfügbar. Versuchen Sie es erneut oder kontaktieren Sie uns direkt.",retry:"Erneut laden"},
 en:{loading:"Starting your assistant …",error:"The chat is temporarily unavailable. Please retry or contact us directly.",retry:"Retry"},
 zh:{loading:"正在啟動助理…",error:"聊天服務暫時無法使用。請重試或直接聯絡我們。",retry:"重試"}
};
const initial=lang=>[{id:0,role:"bot",text:words[lang].welcome,links:[],related:[]}];

export function Assistant({lang}) {
 const [activeLang,setActiveLang]=useState(lang);
 const [messages,setMessages]=useState(()=>initial(lang));
 const [input,setInput]=useState("");
 const [expanded,setExpanded]=useState(false);
 const [related,setRelated]=useState([]);
 const [knowledge,setKnowledge]=useState(null);
 const [loadStatus,setLoadStatus]=useState("idle");
 const [retry,setRetry]=useState(0);
 const [open,setOpen]=useState(false);
 const [lastTopic,setLastTopic]=useState(null);
 const dialog=useRef(null), launcher=useRef(null), inputRef=useRef(null), transcript=useRef(null), sequence=useRef(0);
 const t=words[activeLang], status=statusText[activeLang];
 const suggestedIds=knowledge?.suggestedIds||[];
 const allProductIds=knowledge?.allProductIds||[];
 const allServiceIds=knowledge?.allServiceIds||[];
 const nonCatalog=(knowledge?.topicIds||[]).filter(id=>!allProductIds.includes(id)&&!allServiceIds.includes(id));
 useEffect(()=>{
  if(!open)return;
  const controller=new AbortController();
  setLoadStatus("loading");
  fetch(KNOWLEDGE_URL,{signal:controller.signal,cache:"no-store",credentials:"same-origin"})
   .then(r=>{if(!r.ok)throw Error("Knowledge unavailable");return r.json();})
   .then(data=>{const next=createAssistantKnowledge(data);if(!controller.signal.aborted){setKnowledge(next);setRelated(old=>old.length?old.filter(id=>next.topicIds.includes(id)):next.suggestedIds);setLoadStatus("ready");}})
   .catch(()=>{if(!controller.signal.aborted){setKnowledge(null);setLoadStatus("error");}});
  return ()=>controller.abort();
 },[open,retry]);
 const show=()=>{if(!dialog.current.open){dialog.current.showModal();setOpen(true);}};
 const close=()=>{setOpen(false);dialog.current?.close();};
 const reset=(next=activeLang)=>{
  setMessages(initial(next));setInput("");setRelated(suggestedIds);setLastTopic(null);setExpanded(false);
 };
 useEffect(()=>{
   if(!open||!transcript.current)return;
   transcript.current.scrollTop=transcript.current.scrollHeight;
 },[messages,open]);
 function submit(value,forcedTopic=null) {
  const q=String(value??"").trim().slice(0,400);
  if(!q||loadStatus!=="ready"||!knowledge)return;
  const reply=knowledge.answerQuestion(activeLang,q,forcedTopic,lastTopic);
  const a=++sequence.current,b=++sequence.current;
  setMessages(old=>[...old.slice(-39),{id:a,role:"user",text:q},{id:b,role:"bot",text:reply.text,links:reply.links,related:reply.related}]);
  setRelated(reply.related);setLastTopic(reply.ids[0]||null);setInput("");setExpanded(false);
 }
 const chip=id=><button type="button" key={id} onClick={()=>submit(knowledge.topicLabel(activeLang,id),id)}>{knowledge.topicLabel(activeLang,id)}</button>;
 const group=(label,ids)=><div className="mr-chat-group"><h4>{label}</h4><div className="mr-chat-chips">{ids.map(chip)}</div></div>;
 return <>
  <button className="mr-chat-launch" type="button" ref={launcher} aria-haspopup="dialog" aria-controls="morventic-assistant" aria-expanded={open} aria-label={t.title} title={t.title} onClick={show}><MessageSquareText size={22}/></button>
  <dialog id="morventic-assistant" ref={dialog} className="mr-chat-dialog" aria-labelledby="mr-chat-title" onCancel={()=>setOpen(false)} onClose={()=>{setOpen(false);launcher.current?.focus({preventScroll:true});}}>
   <div className="mr-chat-layout" lang={activeLang==="zh"?"zh-Hant":activeLang}>
    <header className="mr-chat-header">
     <span className="mr-chat-brand"><img src="/brand/mr-symbol-light.svg" width="68" height="38" alt=""/></span>
     <div className="mr-chat-heading"><h2 id="mr-chat-title">{t.title}</h2><p>{t.sub}</p></div>
     <button className="mr-chat-icon" type="button" title={t.reset} aria-label={t.reset} onClick={()=>reset()}><RotateCcw size={19}/></button>
     <button className="mr-chat-icon" type="button" title={t.close} aria-label={t.close} onClick={close} autoFocus><X size={23}/></button>
    </header>
    <div className="mr-chat-toolbar">
     <span>{t.topics}</span>
     <label><span className="mr-chat-sr">{t.lang}</span><select value={activeLang} onChange={e=>{setActiveLang(e.target.value);reset(e.target.value);}} aria-label={t.lang}>{locales.map(l=><option key={l} value={l}>{langLabels[l]}</option>)}</select></label>
    </div>
    <div className="mr-chat-transcript" role="log" aria-live="polite" aria-relevant="additions" aria-label={t.title} ref={transcript}>
     {messages.map(m=><div key={m.id} className={"mr-chat-message "+m.role}>
      <span className="mr-chat-sr">{m.role==="bot"?t.assistant:t.your}:</span>
      <div className="mr-chat-bubble"><p>{m.text}</p>
       {!!m.links?.length&&<div className="mr-chat-links">{m.links.map(a=><a key={a.href} href={a.href} {...(a.href.startsWith("https://wa.me/")?{target:"_blank",rel:"noopener noreferrer"}:{})}>{a.label}<ArrowUpRight size={14}/></a>)}</div>}
      </div>
     </div>)}
    </div>
    {loadStatus!=="ready"&&<div className="mr-chat-status" role="status">{loadStatus==="error"?<>{status.error}<button type="button" onClick={()=>setRetry(n=>n+1)}>{status.retry}</button></>:status.loading}</div>}
    {loadStatus==="ready"&&knowledge&&<div className="mr-chat-topics">
     <div className="mr-chat-topic-head"><span>{messages.length>1?t.more:t.topics}</span><button type="button" aria-expanded={expanded} onClick={()=>setExpanded(v=>!v)}>{expanded?t.hide:t.all}<ChevronDown size={14} className={expanded?"turned":""}/></button></div>
     {expanded?<div className="mr-chat-all">
      {group(t.info,nonCatalog)}{group(t.product,allProductIds)}{group(t.services,allServiceIds)}
     </div>:<div className="mr-chat-chips compact">{related.map(chip)}</div>}
    </div>}
    <form className="mr-chat-input-row" onSubmit={e=>{e.preventDefault();submit(input);inputRef.current?.focus();}}>
     <label className="mr-chat-sr" htmlFor="mr-chat-input">{t.label}</label>
     <input id="mr-chat-input" ref={inputRef} autoComplete="off" maxLength={400} disabled={loadStatus!=="ready"} value={input} onChange={e=>setInput(e.target.value)} placeholder={t.placeholder}/>
     <button type="submit" disabled={loadStatus!=="ready"||!input.trim()} aria-label={t.send} title={t.send}><Send size={20}/></button>
    </form>
    <div className="mr-chat-footer">
     <div className="mr-chat-team"><a href={"/"+activeLang+"/contact"}><Mail size={14}/>{t.contact}</a><a href={contact.whatsapp} target="_blank" rel="noopener noreferrer"><MessageCircle size={14}/>WhatsApp</a></div>
     <p>{t.privacy}</p>
    </div>
   </div>
  </dialog>
 </>;
}
