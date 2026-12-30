import React, { useRef, useState, useEffect } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { businessServices } from "./business";
import { serviceLabels } from "./serviceLabels";
import { local, url } from "./navigation";

const assets = ["fleet","product-servers","product-laptops","office","collection","erasure","export"];

export function ServicesCarousel({ lang }) {
  const track = useRef(null);
  const [edges, setEdges] = useState([true, false]);
  const l = local(lang);
  const update = () => {
    const el = track.current;
    if (el) setEdges([el.scrollLeft < 2, el.scrollLeft + el.clientWidth >= el.scrollWidth - 2]);
  };
  useEffect(() => {
    update();
    const observer = new ResizeObserver(update);
    observer.observe(track.current);
    return () => observer.disconnect();
  }, []);
  const move = (direction) => {
    const el = track.current;
    const card = el.firstElementChild;
    el.scrollBy({ left: direction * (card.getBoundingClientRect().width + 20),
      behavior: document.documentElement.dataset.motion==="off" || window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  };
  return (
    <section className="services-carousel section-space" aria-label={l("B2B-Services", "B2B services", "B2B 服務")}>
      <div className="site-shell">
        <div className="carousel-heading">
          <div>
            <div className="section-kicker"><span className="kicker-diamond" />{l("B2B-Services", "B2B services", "B2B 服務")}</div>
            <h2>{l("Ankauf. Verkauf. Remarketing.", "Purchase. Sales. Remarketing.", "收購、銷售與再行銷")}</h2>
            <p>{l("Gewerbliche IT-Posten von der Abholung bis zum internationalen Weiterhandel.", "Explore bulk IT trading, collection and international supply for businesses.", "探索企業 IT 設備的大宗交易、取件與國際供應服務。")}</p>
          </div>
          <div className="carousel-controls">
            <button type="button" disabled={edges[0]} onClick={() => move(-1)} aria-label={l("Vorherige Leistung", "Previous service", "上一項服務")}><ArrowLeft /></button>
            <button type="button" disabled={edges[1]} onClick={() => move(1)} aria-label={l("Nächste Leistung", "Next service", "下一項服務")}><ArrowRight /></button>
          </div>
        </div>
        <div className="service-track" ref={track} onScroll={update} tabIndex={0} aria-label={l("Leistungen durchblättern", "Browse services", "瀏覽服務")}>
          {businessServices.map((service, i) => (
            <a className="carousel-card" key={service.id} href={url(lang, "services", service.id)}>
              <div className="carousel-image">
                <img src={"/assets/" + assets[i] + ".webp"} alt="" loading="lazy" />
                <span>{String(i + 1).padStart(2, "0")} / 07</span>
              </div>
              <div className="carousel-card-body">
                <h3>{serviceLabels[service.id][lang]}</h3>
                <p>{service.short[lang]}</p>
                <span className="carousel-link">{l("Leistung ansehen", "Explore service", "查看服務")} <ArrowUpRight size={17} /></span>
              </div>
            </a>
          ))}
        </div>
        <a className="carousel-all" href={url(lang, "services")}>{l("Alle Leistungen", "All services", "全部服務")} <ArrowRight size={18} /></a>
      </div>
    </section>
  );
}
