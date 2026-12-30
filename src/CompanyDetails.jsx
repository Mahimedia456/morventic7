import React from "react";
import { Check, Phone, Mail, MessageCircle, MapPin, PackageCheck, CreditCard, Truck } from "lucide-react";
import { contact, contactCopy } from "./contact";
import { local, url } from "./navigation";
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
const sources=[
 ["Leasing-Rückläufer und Leasinggesellschaften","Leasing returns and leasing companies","租賃退回設備及租賃公司"],
 ["Büro- und Firmenauflösungen","Office and company clearances","辦公室及企業清場"],
 ["IT-Unternehmen und IT-Systemhäuser","IT companies and systems integrators","IT 企業及系統整合商"],
 ["Rechenzentren","Data centres","資料中心"],
 ["Schulen und Bildungseinrichtungen","Schools and educational institutions","學校及教育機構"],
 ["Kommunen und Behörden","Municipalities and public authorities","地方政府及公共機關"],
 ["Banken und Versicherungen","Banks and insurers","銀行及保險公司"],
 ["Versicherungsrückläufer","Insurance returns","保險退回設備"],
 ["Auktionen und Insolvenzversteigerungen","Auctions and insolvency auctions","拍賣及破產拍賣"],
 ["Restposten und Lagerbestände","Surplus and warehouse stock","剩餘貨品及倉庫庫存"],
 ["Großhändler und Distributoren","Wholesalers and distributors","批發商及分銷商"]
];
export function PurchasingSources({lang}) {const l=local(lang);return <section className="company-info section-space"><div className="site-shell"><div className="section-kicker">Morventic Remarketing</div><h2>{l("Wir kaufen IT-Hardware aus:","We purchase IT hardware from:","我們收購來自以下來源的 IT 硬體：")}</h2><ul className="source-grid">{sources.map(s=><li key={s[0]}><Check size={20}/>{l(...s)}</li>)}</ul></div></section>;}
export function Conditions({lang}) {const l=local(lang),c=contactCopy[lang];const cards=[
 [PackageCheck,l("Mindestabnahmemenge","Minimum purchase quantity","最低採購數量"),l("In der Regel 10 Stück pro Produktkategorie, insbesondere CPUs, RAM, Notebooks, Desktop-PCs, Server und weitere IT-Hardware. Kleinere Mengen sind auf Anfrage willkommen. Kontaktieren Sie uns zu individuellen Konditionen und Verfügbarkeit.","Normally 10 units per product category, including CPUs, RAM, laptops, desktop PCs, servers and other IT hardware. Smaller quantities are welcome on request. Contact us to discuss individual conditions and availability.","每個產品類別通常至少 10 件，包括 CPU、RAM、筆電、桌上型電腦、伺服器及其他 IT 硬體。亦歡迎洽詢較少數量，請聯絡我們確認個別條件與供貨情況。")],
 [CreditCard,l("Zahlungsarten","Payment methods","付款方式"),l("PayPal, Überweisung und unter bestimmten Bedingungen Barzahlung. Für internationale Kunden sind alternative Zahlungsvereinbarungen nach vorheriger Absprache möglich.","PayPal, bank transfer and cash under certain conditions. Alternative payment arrangements for international customers may be possible by prior agreement.","PayPal、銀行轉帳，以及特定條件下的現金付款。國際客戶可事先協商其他付款安排。")],
 [Truck,l("Abholung und Anlieferung","Collection and delivery","取件與交貨"),c.location+". "+c.appointment+" "+c.collection]
 ];return <section className="company-info company-conditions section-space" id="business-conditions"><div className="site-shell"><h2>{l("Geschäftskonditionen","Business conditions","交易條件")}</h2><div className="company-card-grid">{cards.map(([Icon,h,p])=><article key={h}><Icon size={28}/><h3>{h}</h3><p>{p}</p></article>)}</div><a className="btn btn-green" href={url(lang,"contact")}>{l("Konditionen anfragen","Discuss your requirements","洽詢交易條件")} ↗</a></div></section>;}
export function Benefits({lang}){const l=local(lang);const items=[
 ["Individuelle Angebote","Individual quotations","個別報價","Modelle, Mengen und Zustand werden transparent abgestimmt.","Models, quantities and condition are agreed transparently.","清楚確認型號、數量及狀況。"],
 ["An- und Verkauf","Buying and selling","收購與銷售","Ein Ansprechpartner für gebrauchte IT-Hardware.","One point of contact for used IT hardware.","二手 IT 硬體的單一聯絡窗口。"],
 ["Abholung nach Absprache","Collection by arrangement","依約取件","Größere Bestände holen wir nach Absprache ab.","We arrange collection for larger inventories.","協商安排大批庫存取件。"],
 ["Internationale Geschäftsbeziehungen","International trading","國際交易","B2B-Handel und Export gebrauchter IT-Hardware.","B2B trading and export of used IT hardware.","二手 IT 硬體企業交易及出口。"]
 ];return <section className="company-info section-space"><div className="site-shell"><h2>{l("Ihre Vorteile","Your benefits","您的優勢")}</h2><div className="company-card-grid benefits-grid">{items.map(a=><article key={a[0]}><Check size={25}/><h3>{l(...a.slice(0,3))}</h3><p>{l(...a.slice(3))}</p></article>)}</div></div></section>;}
