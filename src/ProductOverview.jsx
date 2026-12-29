import React, { useRef } from "react";
import { ArrowUpRight, Image, X } from "lucide-react";
import { productContent } from "./productContent";
import { advice, specs } from "./catalog";
import { local, url } from "./navigation";

export function ProductOverview({ product, lang }) {
  const l = local(lang);
  const dialog = useRef(null);
  const [heading, overview, focus] = productContent[product.id];
  const image = "/assets/" + product.img.replace("product-", "tile-");
  return (
    <section className="product-overview section-space" id="specs">
      <div className="site-shell">
        <div className="product-editorial">
          <div className="product-visual">
            <button type="button" onClick={() => dialog.current.showModal()} aria-label={l("Bild vergrößern", "Enlarge image", "放大圖片")}>
              <img src={image} alt={product.name[lang]} />
              <span><Image size={17} /> {l("Bild ansehen", "View image", "查看圖片")}</span>
            </button>
            <small>{l("Symbolbild · Ausstattung nach Angebot", "Illustrative image · configuration per quote", "示意圖片 · 配置依報價確認")}</small>
            <dialog ref={dialog} className="image-dialog" onClick={e => { if (e.target === e.currentTarget) e.currentTarget.close(); }}>
              <button type="button" onClick={() => dialog.current.close()} aria-label={l("Schließen", "Close", "關閉")}><X /></button>
              <img src={"/assets/" + product.img} alt={product.name[lang]} />
            </dialog>
          </div>
          <article>
            <div className="section-kicker"><span className="kicker-diamond" />{product.name[lang]}</div>
            <h2>{l(...heading)}</h2>
            <p>{l(...overview)}</p>
            <h3>{l("Wichtige Auswahlkriterien", "Key selection criteria", "主要選購規格")}</h3>
            <div className="spec-chips">{specs[product.id].map(s => <span key={s}>{s}</span>)}</div>
            <a className="btn btn-green" href="#enquiry">{l("Kategorie anfragen", "Enquire about this category", "詢問此類產品")} <ArrowUpRight size={18} /></a>
          </article>
        </div>
        <div className="product-lot">
          <article><small>01</small><h3>{l(...focus)}</h3><p>{l(...advice[product.id])}</p></article>
          <article><small>02</small><h3>{l("B2B-Posten vorbereiten", "Prepare a bulk enquiry", "準備批量詢價")}</h3><p>{l("Geben Sie Stückzahl, Hersteller, Modell, Zustand und Standort an. Eine Bestandsliste oder Fotos können Sie im Formular ergänzen. Verfügbarkeit und Preis werden individuell bestätigt.", "Include quantity, manufacturer, model, condition and location. Add an inventory list or photos in the enquiry form. Availability and pricing are confirmed individually.", "請提供數量、製造商、型號、狀況與所在地。可在表單附上庫存清單或照片。供應量及價格將個別確認。")}</p></article>
          <article><small>03</small><h3>{l("An- und Verkauf", "Buying and selling", "收購與銷售")}</h3><p>{l("Bieten Sie Firmenbestände an oder fragen Sie größere Mengen für den Weiterhandel an. Löschanforderungen bitte vor der Übergabe abstimmen.", "Offer company inventory or request larger quantities for resale. Agree on any data erasure requirements before handover.", "可提供企業庫存或詢問大批轉售設備。請在交接前確認資料清除需求。")}</p><a href={url(lang, "services", "purchase")}>{l("Zum IT-Ankauf", "IT hardware purchase", "IT 硬體收購")} <ArrowUpRight size={16} /></a></article>
        </div>
      </div>
    </section>
  );
}
