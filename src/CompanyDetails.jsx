import React from "react";
import { Check, Phone, Mail, MessageCircle, MapPin, PackageCheck, CreditCard, Truck } from "lucide-react";
import { contact, contactCopy } from "./contact";
import { local, url } from "./navigation";
import { purchaseSources, tradeTerms } from "./tradeInfo.js";
export function ContactDetails({lang, warehouse=true}) {
 const c=contactCopy[lang];
 return <div className="business-contact">
  <p className="business-address"><MapPin size={17}/><span><strong>{c.address}</strong><br/>{contact.street}<br/>{contact.city}</span></p>
  <a href={contact.phoneHref}><Phone size={16}/><span>{c.phone}: {contact.phone}</span></a>
  <a href={contact.mobileHref}><Phone size={16}/><span>{local(lang)("Handy","Mobile","手機")}: {contact.mobile}</span></a>
  <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer"><MessageCircle size={16}/><span>{local(lang)("WhatsApp-Nachricht senden","Send a WhatsApp message","傳送 WhatsApp 訊息")}</span></a>
  {contact.emails.map(m=><a key={m} href={"mailto:"+m}><Mail size={16}/><span>{m}</span></a>)}
  <p>{c.location}<br/>{c.appointment}<br/>{c.collection}</p>
  {warehouse&&<p className="warehouse-note">{c.warehouse}</p>}
 </div>;
}
export function PurchasingSources({lang}) {const l=local(lang);return <section className="company-info section-space"><div className="site-shell"><div className="section-kicker">Morventic Remarketing</div><h2>{l("Wir kaufen IT-Hardware aus:","We purchase IT hardware from:","我們收購來自以下來源的 IT 硬體：")}</h2><ul className="source-grid">{purchaseSources.map(s=><li key={s[0]}><Check size={20}/>{l(...s)}</li>)}</ul></div></section>;}
export function Conditions({lang}) {const l=local(lang),c=contactCopy[lang];const cards=[
 [PackageCheck,l(...tradeTerms.quantity.title),l(...tradeTerms.quantity.answer)],
 [CreditCard,l(...tradeTerms.payment.title),l(...tradeTerms.payment.answer)],
 [Truck,l("Abholung und Anlieferung","Collection and delivery","取件與交貨"),c.location+". "+c.appointment+" "+c.collection]
 ];return <section className="company-info company-conditions section-space" id="business-conditions"><div className="site-shell"><h2>{l("Geschäftskonditionen","Business conditions","交易條件")}</h2><div className="company-card-grid">{cards.map(([Icon,h,p])=><article key={h}><Icon size={28}/><h3>{h}</h3><p>{p}</p></article>)}</div><a className="btn btn-green" href={url(lang,"contact")}>{l("Konditionen anfragen","Discuss your requirements","洽詢交易條件")} ↗</a></div></section>;}
export function Benefits({lang}){const l=local(lang);const items=[
 ["Individuelle Angebote","Individual quotations","個別報價","Modelle, Mengen und Zustand werden transparent abgestimmt.","Models, quantities and condition are agreed transparently.","清楚確認型號、數量及狀況。"],
 ["An- und Verkauf","Buying and selling","收購與銷售","Ein Ansprechpartner für gebrauchte IT-Hardware.","One point of contact for used IT hardware.","二手 IT 硬體的單一聯絡窗口。"],
 ["Abholung nach Absprache","Collection by arrangement","依約取件","Größere Bestände holen wir nach Absprache ab.","We arrange collection for larger inventories.","協商安排大批庫存取件。"],
 ["Internationale Geschäftsbeziehungen","International trading","國際交易","B2B-Handel und Export gebrauchter IT-Hardware.","B2B trading and export of used IT hardware.","二手 IT 硬體企業交易及出口。"]
 ];return <section className="company-info section-space"><div className="site-shell"><h2>{l("Ihre Vorteile","Your benefits","您的優勢")}</h2><div className="company-card-grid benefits-grid">{items.map(a=><article key={a[0]}><Check size={25}/><h3>{l(...a.slice(0,3))}</h3><p>{l(...a.slice(3))}</p></article>)}</div></div></section>;}
