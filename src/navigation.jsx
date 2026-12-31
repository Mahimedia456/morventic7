import React, { useState, useEffect, useRef } from "react";
import {
  ChevronDown,
  ArrowUpRight,
  Mail,
  Globe2,
  Menu,
  X,
  MessageCircle,
  ArrowRight,
} from "lucide-react";
import { categoryData, copy, languages } from "./i18n";
import { businessServices, serviceSlugs, servicesPage } from "./business";
import { serviceLabels } from "./serviceLabels";
import { contact, contactCopy } from "./contact";
import { Assistant } from "./Assistant.jsx";
export const email = contact.emails[0];
export const secondEmail = contact.emails[1];
export const whatsapp = contact.whatsapp;
export const nav = [
  "home",
  "about",
  "products",
  "services",
  "wholesale",
  "sell",
  "contact",
];
export const url = (lang, page = "home", id = "") =>
  "/" +
  lang +
  (page === "home" ? "" : "/" + page) +
  (id ? "/" + (page === "services" ? serviceSlugs[id] : id) : "");
export const local = (lang) => (de, en, zh) => ({ de, en, zh })[lang];
export const items = (lang, page) =>
  (page === "products" ? categoryData : businessServices).map((item) => ({
    path: url(lang, page, item.id),
    label: page === "products" ? item.name[lang] : serviceLabels[item.id][lang],
  }));
function Brand({ lang, footer }) {
  return (
    <a className={footer ? "footer-logo-link" : "logo-link"} href={url(lang)}>
      <img
        width="2071"
        height="523"
        src={"/brand/de" + (footer ? "-footer" : "-header") + ".svg"}
        alt="Morventic Remarketing – An- und Verkauf gebrauchter IT-Hardware"
      />
    </a>
  );
}
function Panel({ lang, section }) {
  const t = copy[lang],
    products = section === "products",
    entries = items(lang, section),
    half = Math.ceil(entries.length / 2),
    l = local(lang);
  return (
    <div
      className={"mega-panel " + (products ? "compact-products" : "")}
      id={"panel-" + section}
      data-section={section}
    >
      <div className="site-shell mega-grid">
        {!products && (
          <div className={"mega-promo " + section}>
            <span className="mr-inline-brand"><img src="/brand/mr-symbol.svg" alt="" /> {t.nav[nav.indexOf(section)]}</span>
            <h3>{products ? t.featuredTitle : servicesPage[lang].title}</h3>
            <p>{products ? t.featuredDesc : servicesPage[lang].intro}</p>
            <a href={url(lang, section)}>
              {products
                ? t.all
                : l("Alle Leistungen", "All services", "全部服務")}{" "}
              <ArrowRight size={17} />
            </a>
          </div>
        )}
        {(products
          ? [entries]
          : [entries.slice(0, half), entries.slice(half)]
        ).map((group, i) => (
          <div key={i} className="mega-list">
            {group.map((entry, j) => (
              <a href={entry.path} key={entry.path}>
                <small>{String(i * half + j + 1).padStart(2, "0")}</small>
                {entry.label}
                <ArrowUpRight size={17} />
              </a>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
export function Header({ lang, page, id }) {
  const t = copy[lang],
    l = local(lang),
    [open, setOpen] = useState(""),
    [mobile, setMobile] = useState(false),
    [sub, setSub] = useState(""),
    ref = useRef(),
    toggle = useRef(),
    timer = useRef();
  function show(key) {
    clearTimeout(timer.current);
    setOpen(key);
  }
  function close() {
    show("");
    setMobile(false);
    setSub("");
  }
  useEffect(() => {
    const outside = (e) => {
      if (!ref.current.contains(e.target)) close();
    };
    document.addEventListener("pointerdown", outside);
    window.addEventListener("resize", close);
    return () => {
      clearTimeout(timer.current);
      document.removeEventListener("pointerdown", outside);
      window.removeEventListener("resize", close);
    };
  }, []);
  const expand = (k) => k === "products" || k === "services";
  useEffect(() => {
    document.addEventListener("keydown", escape);
    return () => document.removeEventListener("keydown", escape);
  }, [open, mobile]);
  function escape(e) {
    if (e.key === "Escape") {
      if (mobile) toggle.current.focus();
      else if (open)
        ref.current
          .querySelector('[aria-controls="panel-' + open + '"]')
          ?.focus();
      close();
    }
  }
  return (
    <>
      <div className="top-strip">
        <span>
          <span className="live-dot" />
          {t.footerNote}
        </span>
        <a href={"mailto:" + email}>
          <Mail size={14} />
          {email}
        </a>
      </div>
      <header
        className="site-header"
        ref={ref}
        onBlur={(e) => {
          if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget))
            close();
        }}
        onMouseEnter={() => clearTimeout(timer.current)}
        onMouseLeave={() => {
          timer.current = setTimeout(() => show(""), 180);
        }}
      >
        <div className="site-shell nav-inner">
          <Brand lang={lang} />
          <nav className="desktop-nav" aria-label={t.footerNav}>
            {nav.map((k, i) => (
              <div
                key={k}
                className="nav-wrap"
                onPointerEnter={(e) => {
                  if (e.pointerType === "mouse") show(expand(k) ? k : "");
                }}
                onFocus={(e) => {
                  if (
                    !e.currentTarget
                      .querySelector(".mega-panel")
                      ?.contains(e.target) &&
                    open !== k
                  )
                    show("");
                }}
              >
                <a
                  aria-current={page === k ? "page" : undefined}
                  className={
                    "nav-link " + ((open || page) === k ? "is-active" : "")
                  }
                  href={url(lang, k)}
                >
                  {t.nav[i]}
                </a>
                {expand(k) && (
                  <button
                    aria-label={t.nav[i] + " " + t.menu}
                    aria-expanded={open === k}
                    aria-controls={"panel-" + k}
                    onClick={(e) =>
                      show(
                        open === k &&
                          (!e.detail || e.nativeEvent.pointerType === "touch")
                          ? ""
                          : k,
                      )
                    }
                    onKeyDown={(e) => {
                      if (e.key === "ArrowDown") {
                        e.preventDefault();
                        show(k);
                        requestAnimationFrame(() =>
                          ref.current.querySelector(".mega-panel a")?.focus(),
                        );
                      }
                    }}
                  >
                    <ChevronDown size={15} />
                  </button>
                )}
                {open === k && <Panel lang={lang} section={k} />}
              </div>
            ))}
          </nav>
          <div
            className="header-actions"
            onMouseEnter={() => show("")}
            onFocus={() => show("")}
          >
            <label className="language-select">
              <Globe2 size={16} />
              <select
                value={lang}
                onChange={(e) => location.assign(url(e.target.value, page, id))}
                aria-label={t.lang}
              >
                {languages.map((k) => (
                  <option key={k} value={k}>
                    {k === "zh" ? "繁體" : k.toUpperCase()}
                  </option>
                ))}
              </select>
            </label>
            <a className="btn btn-green header-cta" href={url(lang, "contact")}>
              {t.contact}
              <ArrowUpRight size={18} />
            </a>
            <button
              className="mobile-toggle"
              ref={toggle}
              aria-expanded={mobile}
              aria-label={t.menu}
              onClick={() => (mobile ? close() : setMobile(true))}
            >
              {mobile ? <X /> : <Menu />}
            </button>
          </div>
        </div>
        {mobile && (
          <nav className="mobile-nav" aria-label={t.menu}>
            {nav.map((k, i) => (
              <div key={k}>
                <div className="mobile-row">
                  <a href={url(lang, k)}>{t.nav[i]}</a>
                  {expand(k) && (
                    <button
                      aria-expanded={sub === k}
                      aria-label={t.nav[i] + " " + t.menu}
                      onClick={() => setSub(sub === k ? "" : k)}
                    >
                      <ChevronDown size={19} />
                    </button>
                  )}
                </div>
                {sub === k && (
                  <div className="mobile-links">
                    {items(lang, k).map((a) => (
                      <a href={a.path} key={a.path}>
                        {a.label}
                        <ArrowUpRight size={16} />
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>
        )}
      </header>
    </>
  );
}
export function Footer({ lang }) {
  const t = copy[lang],
    l = local(lang), c = contactCopy[lang];
  return (
    <>
      <footer className="footer">
        <div className="site-shell">
          <div className="footer-upper">
            <div className="footer-about">
              <Brand lang={lang} footer />
              <p>{t.footerDesc}</p>
              <a className="footer-brand-cta" href={url(lang, "contact")}>{l("Kontakt aufnehmen", "Get in touch", "聯絡我們")} <ArrowUpRight size={16} /></a>
            </div>
            <div className="footer-col">
              <h3>{t.footerNav}</h3>
              {nav.map((k, i) => (
                <a key={k} href={url(lang, k)}>
                  {t.nav[i]}
                </a>
              ))}
            </div>
            {["products", "services"].map((k) => (
              <div className="footer-col" key={k}>
                <h3>{t.nav[nav.indexOf(k)]}</h3>
                {items(lang, k).map((a) => (
                  <a key={a.path} href={a.path}>
                    {a.label}
                  </a>
                ))}
              </div>
            ))}
          </div>
          <div className="footer-contact-strip">
            <div className="footer-contact-item">
              <h3>{c.address}</h3>
              <address>{contact.street}<br/>{contact.city}</address>
              <p>{c.location}</p>
            </div>
            <div className="footer-contact-item">
              <h3>{l("Telefon & WhatsApp", "Phone & WhatsApp", "電話與 WhatsApp")}</h3>
              <a href={contact.phoneHref}>{c.phone}: {contact.phone}</a>
              <a href={contact.mobileHref}>{l("Handy", "Mobile", "手機")}: {contact.mobile}</a>
              <a className="footer-whatsapp" href={whatsapp} target="_blank" rel="noopener noreferrer"><MessageCircle size={15}/> {l("WhatsApp-Nachricht", "Chat on WhatsApp", "WhatsApp 聯絡")} <ArrowUpRight size={13}/></a>
            </div>
            <div className="footer-contact-item">
              <h3>{l("E-Mail", "Email", "電子郵件")}</h3>
              {contact.emails.map(m => <a key={m} href={"mailto:"+m}>{m}</a>)}
            </div>
            <div className="footer-contact-item footer-logistics">
              <h3>{l("Abholung & Anlieferung", "Collection & delivery", "取件與交貨")}</h3>
              <p>{c.appointment} {c.collection}</p>
              <p>{l("Lageradresse für den Versand nach Absprache.","Warehouse shipping address provided by arrangement.","倉庫收貨地址經協商後提供。")}</p>
            </div>
          </div>
          <div className="footer-trading-strip">
            <div>
              <h3>{l("Mindestabnahmemenge","Minimum purchase quantity","最低採購數量")}</h3>
              <p>{l("In der Regel 10 Stück je Produktkategorie. Kleinere Mengen auf Anfrage.","Normally 10 units per product category. Smaller quantities on request.","每個產品類別通常為 10 件，較少數量可另行洽詢。")}</p>
            </div>
            <div>
              <h3>{l("Zahlungsarten","Payment methods","付款方式")}</h3>
              <div className="footer-payment-methods">
                <span>PayPal</span>
                <span>{l("Überweisung","Bank transfer","銀行轉帳")}</span>
                <span>{l("Barzahlung nach Absprache","Cash by arrangement","現金付款需事先協商")}</span>
              </div>
              <p>{l("Internationale Zahlungsvereinbarungen nach Absprache.","Alternative international payment arrangements by agreement.","國際付款方式可事先協商。")}</p>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} Morventic Remarketing</span>
            <div>
              <a href={url(lang, "impressum")}>
                {l("Impressum", "Legal notice", "法律聲明")}
              </a>
              <a href={url(lang, "privacy")}>
                {l("Datenschutzerklärung", "Privacy policy", "隱私權政策")}
              </a>
            </div>
          </div>
        </div>
      </footer>
      <div className="quick-contact">
        {whatsapp && (
          <a
            aria-label="WhatsApp"
            href={whatsapp}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle />
          </a>
        )}
        <a href={"mailto:" + email} aria-label={t.email}>
          <Mail />
        </a>
      </div>
      <Assistant lang={lang} />
    </>
  );
}
