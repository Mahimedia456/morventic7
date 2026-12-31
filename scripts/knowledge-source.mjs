// Build-time source adapter: gathers approved website content into editable JSON.
// Never imported by the browser.
import { copy, categoryData } from "../src/i18n.js";
import { businessServices, serviceDetails, serviceSlugs } from "../src/business.js";
import { serviceLabels } from "../src/serviceLabels.js";
import { specs, advice } from "../src/catalog.js";
import { productContent } from "../src/productContent.js";
import { guides } from "../src/guides.js";
import { contact, contactCopy } from "../src/contact.js";
import { purchaseSources, tradeTerms } from "../src/tradeInfo.js";

export const locales = ["de", "en", "zh"];
export const tr = (lang, list) => list[locales.indexOf(lang)] ?? list[0];
const path = (lang, page="", id="") => "/" + lang + (page ? "/" + page : "") + (id ? "/" + (page === "services" ? serviceSlugs[id] : id) : "");
const normalize = s => String(s ?? "").normalize("NFKD").replace(/\p{M}/gu,"").toLowerCase().replace(/ß/g,"ss").replace(/[^\p{L}\p{N}]+/gu," ").trim();
const aliases = s => s.split("|").map(normalize).filter(Boolean);
const site = (lang, page, id, label) => ({href:path(lang,page,id),label});
const contactLink = lang => site(lang,"contact","",tr(lang,["Kontakt / Anfrage","Contact / enquiry","聯絡／詢價"]));
const productLink = (lang,id) => site(lang,"products",id,categoryData.find(c=>c.id===id).name[lang]);
const serviceLink = (lang,id) => site(lang,"services",id,serviceLabels[id][lang]);
const list = (lang, entries) => entries.map(a=>a[lang]).join(" · ");
const sentence = (...parts) => parts.filter(Boolean).join("\n\n");
const term = (id, names, keys, reply, links, bias=0) => ({id,names,keys:aliases(keys+"|"+names.join("|")),reply,links,bias});

const general = [
 term("conditions", ["Geschäftskonditionen","Business conditions","交易條件"],"business conditions|trading conditions|terms and conditions|commercial terms|geschaftskonditionen|geschaeftskonditionen|handelskonditionen|konditionen|交易條件|交易条件",l=>sentence(tr(l,tradeTerms.quantity.answer),tr(l,tradeTerms.payment.answer),contactCopy[l].appointment),l=>[site(l,"wholesale","",copy[l].nav[4]),contactLink(l)],4),
 term("languages", ["Sprachen","Languages","語言"],"language|languages|speak english|speak german|speak chinese|sprache|sprachen|deutsch sprechen|englisch sprechen|chinesisch|語言|语言|中文|英文|德文",l=>tr(l,["Unsere Website und dieser FAQ-Assistent stehen auf Deutsch, Englisch und traditionellem Chinesisch zur Verfügung. Wählen Sie die gewünschte Sprache oben aus.","Our website and FAQ assistant are available in German, English and Traditional Chinese. Select your preferred language above.","網站及常見問題助理提供德文、英文及繁體中文，請於上方選擇語言。"]),l=>[site(l,"","",copy[l].nav[0])],2),
 term("quantity", tradeTerms.quantity.title, "minimum|minimum order|min order|moq|min quantity|minimum quantity|how many|how many units|how many pieces|quantity|minimum purchase|less than 10|small quantities|single unit|one piece|mindestmenge|mindestabnahme|mindestabnahmemenge|mindestens|wie viele|wieviel stuck|stuckzahl|kleinere mengen|einzelstuck|einzelstueck|weniger als 10|10 stueck|最低|最少|起訂量|起订量|多少件|數量|数量|少量|單件|单件|批量", l=>tr(l,tradeTerms.quantity.answer), l=>[site(l,"wholesale","",copy[l].nav[4]),contactLink(l)],2),
 term("payment", tradeTerms.payment.title,"pay|payment|payments|payment terms|payment conditions|paypal|bank transfer|wire transfer|cash|credit card|bank account|invoice|zahlen|zahlung|zahlungen|zahlungsart|zahlungsarten|zahlungsbedingungen|zahlungsmethoden|zahlt|uberweisung|ueberweisung|barzahlung|bargeld|kreditkarte|bankverbindung|rechnung|bezahlung|付款|支付|轉帳|转账|現金|现金|信用卡|發票|发票", l=>sentence(tr(l,tradeTerms.payment.answer),tr(l,["Zahlungen erfolgen nicht auf der Website. Die Zahlungsdetails werden im Angebot vereinbart.","Payments are not made on this website; details are agreed in the quotation.","本網站不執行付款，付款細節於個別報價中確認。"])), l=>[contactLink(l)],3),
 term("pricing", ["Preise und Angebote","Prices and availability","價格及供貨"], "price|prices|pricing|cost|costs|how much|quote|quotation|discount|stock available|in stock|availability|available|lead time|delivery time|shipping cost|delivery cost|preis|preise|kosten|angebot|angebote|rabatt|verfugbar|verfuegbar|verfugbarkeit|lieferzeit|versandkosten|lagerbestand|auf lager|wie teuer|was kostet|價格|价格|價錢|报价|報價|現貨|现货|庫存|库存|交貨時間|交货时间|運費|运费", l=>tr(l,["Preise, Verfügbarkeit, Zustand, Lieferzeit und etwaige Lieferkosten werden je Warenposten individuell bestätigt. Wir zeigen keine Live-Bestände oder verbindlichen Preise. Senden Sie Hersteller, Modell, Menge und Anforderungen für ein Angebot.","Prices, availability, condition, lead time and any delivery costs are confirmed for each lot. There is no live inventory or fixed online pricing. Send the brand, model, quantity and requirements for a quotation.","價格、供貨、狀況、交期及運費依貨批個別確認；本站不提供即時庫存或固定價格。請提供品牌、型號、數量及需求以取得報價。"]),l=>[site(l,"wholesale","",copy[l].nav[4]),contactLink(l)],2),
 term("warehouse", ["Lageradresse und Versand","Warehouse address and shipping","倉庫地址及寄送"], "warehouse address|shipping address|ship to|send hardware|where to ship|where can i ship|where can i send|where do i send|lageradresse|versandadresse|lieferadresse|wohin senden|wohin schicken|ware versenden|anliefern|倉庫地址|仓库地址|寄到哪|寄送地址|收貨地址|收货地址",l=>sentence(contactCopy[l].warehouse,contactCopy[l].appointment),l=>[contactLink(l)],5),
 term("contact", ["Kontakt","Contact","聯絡方式"],"contact|contact information|phone|telephone|landline|whatsapp|email|e mail|call|how to reach|telefon|festnetz|handy|rufnummer|kontakt|kontaktdaten|anrufen|mail|telefonnummer|聯絡|联系|電話|电话|電郵|邮件|電子郵件|邮箱",l=>sentence(`${contact.name}\n${contact.street}, ${contact.city}\n${contactCopy[l].phone}: ${contact.phone}\nWhatsApp: ${contact.mobile}\n${contact.emails.join("\n")}`,contactCopy[l].appointment),l=>[contactLink(l),{href:contact.whatsapp,label:"WhatsApp"},{href:"mailto:"+contact.emails[0],label:contact.emails[0]}],1),
 term("location", ["Geschäftsadresse","Business location","營業地址"], "where are you|where located|address|location|visit|opening hours|business hours|standort|adresse|geschaftsadresse|geschaeftsadresse|wo seid|wo befindet|offnungszeiten|oeffnungszeiten|besuch|griesheim|darmstadt|地址|地點|地点|在哪|營業時間|营业时间",l=>sentence(contactCopy[l].location,`${contact.street}, ${contact.city}, ${tr(l,["Deutschland","Germany","德國"])}`,contactCopy[l].appointment,tr(l,["Feste Öffnungszeiten sind auf der Website nicht angegeben. Bitte vereinbaren Sie einen Termin.","Fixed opening hours are not published. Please arrange an appointment.","網站未列固定營業時間，請事先預約。"])),l=>[contactLink(l)],1),
 term("products", ["Produktgruppen","Product categories","產品分類"],"products|categories|hardware range|what hardware|what products|what do you sell|what do you buy|what do you offer|portfolio|sortiment|produkte|produktgruppen|produktkategorien|welche hardware|welche produkte|was kauft ihr|was verkauft ihr|產品|产品|分類|分类|有哪些|什麼設備|什么设备",l=>sentence(tr(l,["Wir handeln mit folgenden Produktgruppen:","We trade the following product categories:","我們交易以下產品類別："]),list(l,categoryData.map(c=>c.name)),copy[l].noPrice),l=>[site(l,"products","",copy[l].nav[2]),contactLink(l)],1),
 term("services", ["B2B-Services","B2B services","企業服務"],"services|what services|service list|b2b services|leistungen|dienstleistungen|welche leistungen|服務|服务|有哪些服務",l=>sentence(tr(l,["Unsere B2B-Leistungen:","Our B2B services:","我們的企業服務："]),list(l,Object.values(serviceLabels))),l=>[site(l,"services","",copy[l].nav[3]),contactLink(l)],1),
 term("sources", ["Ankaufsquellen","Sources of hardware","設備來源"], "sources|source of hardware|where do you get|where do you buy|schools|school|bank|insurance|auction|insolvency|liquidation|surplus stock|municipalities|data centres|data centers|distributor|ankaufsquellen|herkunft|woher|schulen|banken|versicherungen|auktionen|insolvenz|restposten|lagerbestande|lagerbestaende|kommunen|behorden|rechenzentren|distributoren|來源|来源|學校|学校|銀行|银行|保險|保险|拍賣|拍卖|政府|資料中心|数据中心|分銷商|分销商",l=>sentence(tr(l,["Wir kaufen IT-Hardware aus folgenden Bereichen:","We purchase IT hardware from the following sources:","我們收購來自以下來源的 IT 硬體："]),purchaseSources.map(v=>"• "+tr(l,v)).join("\n")),l=>[serviceLink(l,"purchase"),contactLink(l)],2),
 term("form", ["Anfragen und Bestandslisten","Enquiry and inventory lists","詢價及庫存清單"],"attachment|attachments|upload|file size|inventory list|stock list|photos|csv|xlsx|pdf|how to enquire|submit enquiry|submit inquiry|form|formular|datei|dateien|anhang|anhange|hochladen|bestandsliste|warenliste|fotos|anfrage senden|anfrage absenden|詢價表單|询价表单|附件|上傳|上传|庫存清單|库存清单|照片",l=>sentence(tr(l,["Für eine Anfrage benötigen wir eine geschäftliche E-Mail und Angaben zur Hardware; Firmenname und Telefon sind optional. Nennen Sie Hersteller, Modelle, Stückzahl, Zustand und Standort. Bestandslisten und Fotos können Sie im Anfrageformular anhängen.","An enquiry needs a business email and hardware details; company name and phone are optional. Include brand, model, quantity, condition and location. Attach an inventory list or photos in the enquiry form.","詢價須提供商務電子郵件及硬體資訊；公司名稱及電話為選填。請提供品牌、型號、數量、狀況及地點，可於表單附上庫存清單及照片。"]),copy[l].uploadHint+" "+tr(l,["Maximal 4 Dateien.","Up to 4 files.","最多 4 個檔案。"])),l=>[contactLink(l)],2),
 term("process", ["Ablauf","How trading works","交易流程"],"process|how it works|how does it work|steps|procedure|how to trade|ablauf|wie funktioniert|wie geht|schritte|abwicklung|交易流程|流程|步驟|步骤|怎麼交易|怎么交易",l=>copy[l].steps.map(([n,heading,text])=>n+" "+heading+": "+text).join("\n"),l=>[contactLink(l)],1),
 term("shop", ["B2B statt Online-Shop","B2B rather than online shop","企業詢價而非網店"],"online shop|webshop|shop|checkout|cart|shopping cart|order online|retail|private customer|individual buyer|onlineshop|online shop|warenkorb|privatkunde|einzelhandel|online bestellen|網店|网店|購物車|购物车|零售|個人客戶|个人客户",l=>copy[l].faq[2][1]+" "+copy[l].heroDesc,l=>[contactLink(l)],2),
 term("repair", ["Reparatur und Aufbereitung","Repair and refurbishment","維修與翻新"],"repair|repairs|refurbishment|refurbish|refurbished|fix laptop|repair service|reparatur|reparieren|aufbereitung|instandsetzung|維修|维修|翻新",l=>copy[l].faq[3][1],l=>[site(l,"services","",copy[l].nav[3]),contactLink(l)],4),
 term("condition", ["Produktzustand","Product condition","產品狀況"],"condition|new or used|used or new|tested|functional|broken|defective|damage|grade|grading|zustand|gebraucht oder neu|neu oder gebraucht|getestet|funktionsfahig|defekt|beschadigt|beschädigt|新品|二手|狀況|状况|故障|損壞|损坏|測試|测试",l=>sentence(copy[l].faq[5][1],tr(l,["Bitte geben Sie den tatsächlichen Zustand und bekannte Defekte an. Angebote werden individuell geprüft; es gibt keine pauschale Qualitätszusage.","Specify the actual condition and known defects. Offers are reviewed individually; there is no blanket quality guarantee.","請說明實際狀況及已知故障。每筆報價個別評估，不作通用品質保證。"])),l=>[site(l,"products","",copy[l].nav[2]),contactLink(l)],1),
 term("privacy", ["Datenschutz","Privacy","隱私權"],"privacy|personal data|gdpr|tracking|cookies|cookie|data protection|datenschutz|dsgvo|personenbezogen|personenbezogene daten|隱私|隐私|個人資料|个人信息|個資|個人信息",l=>tr(l,["Dieser FAQ-Assistent verarbeitet Ihre Eingabe lokal in Ihrem Browser und sendet sie nicht an einen KI-Dienst. Geschäftsanfragen werden nur über die dafür vorgesehenen Kontaktwege bearbeitet. Bitte geben Sie im Chat keine vertraulichen Daten ein. Einzelheiten finden Sie in der Datenschutzerklärung.","This FAQ assistant processes input locally in your browser and does not send it to an AI service. Business enquiries are handled through the designated contact channels. Please do not enter confidential data here. See the privacy policy for details.","此常見問題助理在瀏覽器內處理輸入，不傳送至 AI 服務。正式詢價請使用指定聯絡方式，請勿於聊天輸入機密資料。詳情請參閱隱私權政策。"]),l=>[site(l,"privacy","",copy[l].pageTitles.privacy)],4),
 term("legal", ["Impressum und USt-ID","Legal notice and VAT ID","法律聲明及增值稅編號"],"impressum|legal notice|vat|vat id|tax number|ust id|umsatzsteuer|umsatzsteuer id|ust idnr|ust id nr|de479494541|legal name|firmierung|增值稅|增值税|稅號|税号|法律聲明|法律声明", l=>sentence(contact.name+"\n"+contact.street+", "+contact.city, tr(l,["USt-IdNr.: ","VAT ID: ","增值稅識別號："])+contact.vat,tr(l,["Weitere Angaben finden Sie im Impressum.","Further details are available in our legal notice.","詳情請參閱法律聲明。"])),l=>[site(l,"impressum","",copy[l].pageTitles.impressum)],4),
 term("uncertain", ["Individuelle Vereinbarungen","Individual agreements","個別協議"],"warranty|guarantee|return policy|refund|returns policy|rma|iso 27001|iso 9001|certified company|gewahrleistung|gewährleistung|gewaehrleistung|garantie|ruckgabe|rueckgabe|ruckerstattung|zertifizierte firma|保固|保修|保證|保证|退貨|退货|退款",l=>tr(l,["Dazu ist keine allgemeine Zusage auf der Website veröffentlicht. Verbindliche Bedingungen und etwaige Nachweise müssen Sie vorab mit Morventic vereinbaren.","No general commitment on that subject is published on the website. Please confirm binding conditions and any documentation with Morventic in advance.","網站未公布此事項的一般承諾，請事先聯絡 Morventic 確認具約束力的條件及所需文件。"]),l=>[contactLink(l)],5),
 term("about", ["Über Morventic","About Morventic","關於 Morventic"],"about|about us|company|who are you|what is morventic|what do you do|morventic remarketing|uber uns|ueber uns|unternehmen|wer seid|wer sind sie|was macht morventic|關於|关于|公司介紹|公司介绍|你們是|你们是",l=>copy[l].aboutBody,l=>[site(l,"about","",copy[l].nav[1]),contactLink(l)]),
];
const productKeys = {
 ram:"ram|memory|ddr4|ddr5|ecc|rdimm|udimm|dimm|so dimm|arbeitsspeicher|speichermodul|speichermodule|記憶體|内存|記憶體模組",
 cpu:"cpu|cpus|processor|processors|intel|xeon|epyc|amd|prozessor|prozessoren|處理器|处理器",
 storage:"ssd|ssds|hdd|nvme|sata|sas|hard drive|hard drives|storage|drive|drives|disk|disks|festplatte|festplatten|datenspeicher|laufwerk|laufwerke|儲存裝置|存储|硬碟|硬盘|磁碟|磁盘",
 servers:"server|servers|rack server|tower server|serverhardware|serverkomponenten|伺服器|服务器",
 laptops:"laptop|laptops|notebook|notebooks|thinkpad|latitude|elitebook|business laptop|business notebook|筆電|笔电|筆記型電腦|笔记本电脑",
 desktops:"desktop|desktops|desktop pc|desktop pcs|pc|pcs|workstation|workstations|mini pc|sff|rechner|computer|桌上型電腦|台式机|桌面電腦|工作站",
 motherboards:"motherboard|motherboards|mainboard|mainboards|board|boards|platine|platinen|主機板|主板|電路板|电路板",
 networking:"network|networking|switch|switches|router|routers|network equipment|poe|sfp|netzwerk|netzwerktechnik|路由器|交換器|交换机|網路|网络",
 components:"components|component|psu|power supply|power supplies|fan|fans|expansion card|gpu|graphics card|netzteil|netzteile|lufter|lüfter|erweiterungskarten|komponenten|零組件|零件|電源|电源|風扇|风扇|顯示卡|显卡",
};
const serviceKeys = {
 purchase:"sell to you|sell my|sell our|selling hardware|you buy|do you buy|purchase from us|buy from us|offer hardware|we sell|sell hardware|sell|ankauf|ankaufen|hardware anbieten|verkaufen|ich verkaufe|wir verkaufen|kaufen sie|收購|收购|賣給|卖给|出售|回收",
 sales:"do you sell|you sell|sell to me|buy hardware|buy from you|buy wholesale|buy used|wholesale|reseller|bulk purchase|i want to buy|i need to buy|kaufen|groshandel|grosshandel|großhandel|weiterhandel|wiederverkaufer|verkauf|verkaufen sie|hardware kaufen|採購|采购|批發|批发|購買|购买|經銷商|经销商",
 leasing:"leasing returns|leasing return|lease returns|lease|leasing|off lease|leasingrucklaufer|leasingruecklaeufer|rucklaufer|ruecklaeufer|租賃|租赁|租賃退回|租赁退回",
 office:"office clearance|office closure|company clearance|office move|office relocation|restructuring|buroauflosung|bueroaufloesung|firmenauflosung|firmenaufloesung|umzug|raumung|räumung|betriebsauflosung|辦公室清場|办公室清场|搬遷|搬迁|結業|结业|企業清場|企业清场",
 collection:"collection|collect|pickup|pick up|pick up service|loading access|ramp|pallet|delivery|collect hardware|abholung|abholen|abgeholt|abholservice|anlieferung|ladung|ladestelle|rampe|paletten|transport|logistik|取件|取貨|取货|到場|上門|上门|收取|交貨|交货|物流|貨運|货运",
 erasure:"data erasure|data deletion|delete data|erase data|erase|wipe|wiping|wipe drive|deletion certificate|erasure certificate|certificate|data wipe|data destruction|secure deletion|datenloschung|datenloeschung|daten loschen|loschzertifikat|loeschzertifikat|zertifikat|festplatte loschen|löschzertifikat|資料刪除|数据删除|資料清除|数据清除|刪除證明|删除证明|清除證明|擦除|清除資料",
 export:"export|international|international shipping|shipping abroad|shipping to china|ship to china|send to china|deliver to china|china delivery|shipping overseas|countries|which countries|europe|eu|exportieren|internationaler handel|ausland|weltweit|lander|länder|europa|ausfuhr|出口|國際|国际|海外|寄到中國|寄到中国|歐盟|欧盟|歐洲|欧洲"
};
const serviceTopics=businessServices.map(s=>term(s.id,locales.map(l=>serviceLabels[s.id][l]),serviceKeys[s.id],(l,q)=>{
 return serviceDetails[s.id][l].intro;
},l=>[serviceLink(l,s.id),contactLink(l)], s.id==="erasure"?7:1));
const productTopics=categoryData.map(c=>term(c.id,locales.map(l=>c.name[l]),productKeys[c.id],l=>sentence(tr(l,["Diese Produktgruppe gehört zu unserem B2B-Handel. Verfügbarkeit und Zustand werden auf Anfrage bestätigt.","This category is part of our B2B hardware range. Availability and condition are confirmed on request.","此類產品屬於我們的企業硬體交易範圍，供貨及狀況依詢價確認。"]),tr(l,productContent[c.id][1]),specs[c.id].join(" · "),tr(l,advice[c.id])),l=>[productLink(l,c.id),contactLink(l)]));

const records = [...general,...serviceTopics,...productTopics];
const productIds = new Set(categoryData.map(c=>c.id));
const serviceIds = new Set(businessServices.map(s=>s.id));
const localize = fn => Object.fromEntries(locales.map(l=>[l,fn(l)]));
const erasureNote = [
 "Ein Löschzertifikat ist auf Anfrage und nur nach bestätigter, tatsächlich erbrachter Löschung verfügbar.",
 "A deletion certificate is on request and only available after the confirmed service has actually been completed.",
 "刪除證明須事先提出需求，且僅於確認並實際完成服務後提供。"
];
export function generateTopics(){
 return records.map(r=>{
  const isService=serviceIds.has(r.id);
  const result={
   id:r.id,
   group:productIds.has(r.id)?"products":isService?"services":"general",
   title:localize(l=>tr(l,r.names)),
   keywords:[...new Set(r.keys)],
   priority:r.bias,
   answer:localize(l=>r.reply(l,"")),
   links:localize(l=>r.links(l))
  };
  if(isService){
   result.sections=localize(l=>{
    const d=serviceDetails[r.id][l], g=guides[r.id];
    return [...d.sections,[tr(l,g[0]),tr(l,g[1])]].map(([heading,text])=>({heading,text}));
   });
   result.defaultSections=r.id==="erasure"?2:1;
   if(r.id==="erasure")result.note=localize(l=>tr(l,erasureNote));
  }
  return result;
 });
}
export const defaults={
 defaultLocale:"de",
 quantityHintBelow:10,
 languages:locales,
 suggestedTopics:["purchase","sales","quantity","payment","products","collection","erasure","export","contact"],
 contactLinks:localize(l=>[contactLink(l),{href:contact.whatsapp,label:"WhatsApp"},{href:"mailto:"+contact.emails[0],label:contact.emails[0]}]),
 fallback: {
  de:"Vielen Dank für Ihre Nachricht! Unser Team steht Ihnen hier im Chat gerade nicht zur Verfügung. Kontaktieren Sie uns gerne per WhatsApp oder senden Sie uns eine Anfrage. Wir helfen Ihnen gerne weiter.",
  en:"Thank you for your message! Our team is currently unavailable in this chat. Please contact us on WhatsApp or send us an enquiry. We’ll be happy to help.",
  zh:"感謝您的訊息！我們的團隊目前無法在此聊天中提供即時協助。歡迎透過 WhatsApp 聯絡我們，或提交詢價。我們很樂意為您提供協助。"
 },
 greeting:localize(l=>tr(l,["Hallo! Fragen Sie mich gerne zu Produkten, Ankauf, Verkauf oder unseren Konditionen.","Hello! Ask about products, buying, selling or our trading conditions.","您好！歡迎詢問產品、收購、銷售或交易條件。"])),
 thanks:localize(l=>tr(l,["Gerne! Haben Sie weitere Fragen?","You're welcome! Any other questions?","不客氣！還有其他問題嗎？"]))
};
export const faqForLocale=lang=>copy[lang].faq.map(([heading,text],i)=>({heading,text:i===4?serviceDetails.export[lang].intro:text}));
