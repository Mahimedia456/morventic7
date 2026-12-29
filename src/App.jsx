import { MotionController, MotionButton, TradeRoutes } from "./Experience";
import { Legal } from "./Legal";
import React, { useState } from "react";
import {
  ArrowUpRight,
  ArrowDown,
  Check,
  Mail,
  MessageCircle,
  Truck,
  PackageCheck,
  Boxes,
  Building2,
  FileCheck2,
  Globe2,
  Warehouse,
  ChevronRight,
} from "lucide-react";
import { copy, categoryData, languages, pageSlugs } from "./i18n";
import {
  businessServices,
  servicesPage,
  serviceSlugs,
  serviceDetails,
} from "./business";
import { related, focus, advice, specs, planning } from "./catalog";
import {
  Header,
  Footer,
  email,
  secondEmail,
  whatsapp,
  url,
  nav,
  local,
} from "./navigation";
import { guides } from "./guides";
import { ServicesCarousel } from "./ServicesCarousel";
import { serviceLabels } from "./serviceLabels";
import { ProductOverview } from "./ProductOverview";
import { InquiryForm } from "./Inquiry";
const byId = (id) => categoryData.find((c) => c.id === id);
const svc = (id) => businessServices.find((s) => s.id === id);
const media = (name) => "/assets/" + name;
function Tag({ children, light = false }) {
  return (
    <div className={"section-kicker" + (light ? " light" : "")}>
      <span className="kicker-diamond" />
      {children}
    </div>
  );
}
function SectionHeader({ label, title, subtitle, dark = false }) {
  return (
    <div className={`section-head reveal ${dark ? "on-dark" : ""}`}>
      <Tag light={dark}>{label}</Tag>
      <h2>{title}</h2>
      {subtitle && <p>{subtitle}</p>}
    </div>
  );
}
function FAQ({ t }) {
  const [open, setOpen] = useState(0);
  return (
    <section className="faq-section section-space">
      <div className="site-shell faq-grid">
        <div className="faq-intro reveal">
          <Tag>FAQ / MORVENTIC</Tag>
          <h2>{t.faqTitle}</h2>
          <p>{t.pageIntros.contact}</p>
          <span className="faq-mark">?</span>
        </div>
        <div className="faq-rows">
          {t.faq.map(([q, a], i) => (
            <div
              key={q}
              className={"faq-item reveal " + (open === i ? "expanded" : "")}
            >
              <button
                aria-expanded={open === i}
                onClick={() => setOpen(open === i ? -1 : i)}
              >
                <span className="faq-n">{String(i + 1).padStart(2, "0")}</span>
                <strong>{q}</strong>
                <span className="faq-cross">{open === i ? "−" : "+"}</span>
              </button>
              {open === i && <p>{a}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
function Ending({ lang, t, go }) {
  return (
    <section className="ending-section">
      <div className="site-shell ending-inner">
        <div>
          <Tag light>{t.endingKicker}</Tag>
          <h2>{t.endingTitle}</h2>
          <p>{t.endingDesc}</p>
        </div>
        <a className="btn btn-light" href={url(lang, "contact")}>
          {t.contact}
          <span>↗</span>
        </a>
      </div>
    </section>
  );
}
function Process({ t }) {
  return (
    <section className="process-section section-space">
      <div className="site-shell">
        <SectionHeader label={t.processKicker} title={t.processTitle} />
        <div className="process-row">
          {t.steps.map(([num, title, desc]) => (
            <div className="process-cell reveal" key={num}>
              <span className="process-num">{num}</span>
              <span className="process-rule" />
              <h3>{title}</h3>
              <p>{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
function Button({ to, children, outline = false }) {
  return (
    <a className={"btn " + (outline ? "btn-outline" : "btn-green")} href={to}>
      {children}
      {to.startsWith("#") ? (
        <ArrowDown size={17} />
      ) : (
        <ArrowUpRight size={18} />
      )}
    </a>
  );
}
export const routes = languages.flatMap((lang) => [
  ...pageSlugs.map((k) => url(lang, k)),
  ...categoryData.map((c) => url(lang, "products", c.id)),
  ...businessServices.map((s) => url(lang, "services", s.id)),
]);
export function resolve(path) {
  const [locale, k, slug] = path.split("/").filter(Boolean);
  const lang = languages.includes(locale) ? locale : "de",
    t = copy[lang],
    l = local(lang);
  const page = k || "home",
    sp = servicesPage[lang];
  const product = page === "products" && byId(slug),
    service =
      page === "services" &&
      businessServices.find((b) => serviceSlugs[b.id] === slug);
  const id = product?.id || service?.id || "",
    d = service ? serviceDetails[id][lang] : null;
  const missing = path !== "/" && !routes.includes(path.replace(/\/+$/, ""));
  const trading = page === "wholesale" || page === "sell";
  const title = missing
    ? "404"
    : product
      ? product.name[lang]
      : d
        ? serviceLabels[id][lang]
        : {
            home: l(
              "IT-Ankauf und Großhandel",
              "Used IT hardware wholesale",
              "二手 IT 設備批發",
            ),
            about: l(
              "Über Morventic Remarketing",
              "About Morventic Remarketing",
              "關於 Morventic Remarketing",
            ),
            products: l(
              "IT-Hardware im Großhandel",
              "Wholesale IT hardware",
              "IT 硬體批發",
            ),
            services: l(
              "B2B-Services für gebrauchte IT",
              "B2B hardware services",
              "企業二手 IT 服務",
            ),
            sell: l(
              "IT-Bestände verkaufen",
              "Sell your IT inventory",
              "出售企業 IT 庫存",
            ),
            wholesale: l(
              "IT-Großhandel für Händler",
              "Source hardware in bulk",
              "大宗採購 IT 設備",
            ),
          }[page] || t.pageTitles[page];
  const intro = product
    ? l(...advice[id])
    : d
      ? d.intro
      : {
          home: l(
            "Wir kaufen, verkaufen und exportieren gebrauchte IT-Hardware in großen Mengen. Für Unternehmen, Leasinggesellschaften und Händler.",
            "We buy, sell and export used IT hardware in bulk for companies, leasing firms and resellers.",
            "我們為企業、租賃公司及經銷商大批收購、銷售及出口二手 IT 硬體。",
          ),
          services: sp.intro,
          about: sp.bulkBody,
          sell: serviceDetails.purchase[lang].intro,
          wholesale: serviceDetails.sales[lang].intro,
        }[page] || t.pageIntros[page];
  return {
    lang,
    page,
    id,
    t,
    l,
    product,
    service,
    d,
    title,
    intro,
    sp,
    trading,
    missing,
    seo:
      d?.seo || (page === "about" ? title : title + " | Morventic Remarketing"),
  };
}
function Hero({ ctx, anchor }) {
  const { lang, t, title, intro, page, product, id, l } = ctx;
  const photo =
    product?.img ||
    {
      purchase: "fleet",
      sales: "product-servers",
      leasing: "product-laptops",
      office: "office",
      collection: "collection",
      erasure: "erasure",
      export: "export",
      about: "contact",
      services: "warehouse",
      products: "product-motherboards",
      wholesale: "warehouse",
      sell: "product-desktops",
      contact: "contact",
    }[id || page] + ".webp";
  const label = t.nav[nav.indexOf(page)];
  return (
    <section className={"mast" + (ctx.service ? " service-mast" : "")}>
      <div className="site-shell mast-grid">
        <div className="mast-copy">
          <div className="crumb">
            <a href={url(lang)}>{t.nav[0]}</a>
            <ChevronRight size={14} />
            <a href={url(lang, page)}>{label}</a>
            {product && " / " + product.code}
          </div>
          <h1>{title}</h1>
          <p>{intro}</p>
          <Button to={"#" + anchor}>
            {anchor === "catalog"
              ? t.all
              : anchor === "directory"
                ? l("Leistungen ansehen", "View services", "瀏覽服務")
                : anchor === "company"
                  ? t.learn
                  : page === "sell"
                    ? t.sellCta
                    : page === "wholesale"
                      ? t.wholesaleCta
                      : t.contact}
          </Button>
        </div>
        <div className="mast-photo">
          <img
            src={media(photo)}
            fetchpriority="high"
            alt={product?.name?.[lang] || ""}
          />
        </div>
      </div>
    </section>
  );
}
function Catalog({ ctx, ids }) {
  const { lang, t, l } = ctx,
    [key, setKey] = useState("all");
  const groups = [
    ["all", l("Alle", "All", "全部")],
    [
      "systems",
      l("Systeme", "Systems", "電腦系統"),
      ["laptops", "desktops", "servers"],
    ],
    [
      "parts",
      l("Komponenten", "Components", "零組件"),
      ["ram", "cpu", "motherboards", "components"],
    ],
    [
      "infra",
      l("Speicher & Netzwerk", "Storage & networking", "儲存與網路"),
      ["networking", "storage"],
    ],
  ];
  const filter = ids || groups.find((g) => g[0] === key)[2];
  const list = filter ? filter.map(byId) : categoryData;
  return (
    <section className="section-space catalogue" id="catalog">
      <div className="site-shell">
        <div className="catalog-heading">
          <div>
            <Tag>{t.featuredLabel}</Tag>
            <h2>{t.featuredTitle}</h2>
          </div>
          {ids ? (
            <Button to={url(lang, "products")} outline>
              {t.all}
            </Button>
          ) : (
            <div className="filter-pills">
              {groups.map(([k, n]) => (
                <button
                  key={k}
                  className={key === k ? "active" : ""}
                  aria-pressed={key === k}
                  onClick={() => setKey(k)}
                >
                  {n}
                </button>
              ))}
            </div>
          )}
        </div>
        <div className="products-grid">
          {list.map((c) => (
            <a
              className="product-card"
              href={url(lang, "products", c.id)}
              key={c.id}
            >
              <div className="product-image">
                <span className="prod-badge">{c.code} / 09</span>
                <img
                  src={media(c.img.replace("product-", "tile-"))}
                  loading="lazy"
                  alt={c.name[lang]}
                />
                <span className="product-arrow">
                  <ArrowUpRight />
                </span>
              </div>
              <div className="prod-caption">
                <div>
                  <span className="prod-code">{c.sub[lang]}</span>
                  <h3>{c.name[lang]}</h3>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
function Directory({ ctx, ids }) {
  const { lang, t, sp, l } = ctx;
  return (
    <section id="directory" className="directory section-space">
      <div className="site-shell split">
        <div>
          <Tag>{t.nav[3]}</Tag>
          <h2>
            {ids
              ? l("Passende Leistungen", "Related services", "相關服務")
              : sp.title}
          </h2>
          <p>{ids ? sp.intro : sp.bulkBody}</p>
          {ids && (
            <Button to={url(lang, "services")} outline>
              {t.nav[3]}
            </Button>
          )}
        </div>
        <div>
          {(ids ? ids.map(svc) : businessServices).map((s) => {
            const Icon = {
              purchase: PackageCheck,
              sales: Boxes,
              leasing: Warehouse,
              office: Building2,
              collection: Truck,
              erasure: FileCheck2,
              export: Globe2,
            }[s.id];
            return (
              <a
                className="service-row"
                key={s.id}
                href={url(lang, "services", s.id)}
              >
                <Icon size={30} strokeWidth={1.6} />
                <div>
                  <h3>{serviceLabels[s.id][lang]}</h3>
                  <p>{s.short[lang]}</p>
                </div>
                <ArrowUpRight />
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
function Trade({ ctx }) {
  const { lang, t } = ctx;
  return (
    <section className="trade-pair site-shell">
      {["purchase", "sales"].map((id, i) => (
        <a key={id} href={url(lang, i ? "wholesale" : "sell")}>
          <span>
            {i ? t.wholesaleCta : t.sellCta} <ArrowUpRight />
          </span>
          <h2>{svc(id).title[lang]}</h2>
          <p>{serviceDetails[id][lang].intro}</p>
        </a>
      ))}
    </section>
  );
}
function Story({ ctx }) {
  const { lang, t, page } = ctx;
  return (
    <section className="story-section" id="company">
      <div className="site-shell story-grid">
        <div className="story-visual">
          <img src={media("warehouse.webp")} loading="lazy" alt="" />
          <div className="story-visual-stamp">
            MR<span>REMARKETING</span>
          </div>
        </div>
        <div className="story-content">
          <Tag>{t.aboutKicker}</Tag>
          <h2>{t.aboutTitle}</h2>
          <p>{t.aboutBody}</p>
          <div className="story-quote">{t.aboutTag}</div>
          <Button to={url(lang, page === "about" ? "contact" : "about")}>
            {page === "about" ? t.contact : t.learn}
          </Button>
        </div>
      </div>
    </section>
  );
}

function Enquire({ ctx, sid = "" }) {
  const { lang, t, l, product } = ctx,
    info = sid ? serviceDetails[sid][lang] : null;
  return (
    <section className="form-page section-space" id="enquiry">
      <div className="site-shell form-page-grid">
        <div className="form-page-info">
          <Tag>{t.contactLead}</Tag>
          <h2>{product ? product.name[lang] : t.endingTitle}</h2>
          <p>
            {info
              ? l(...planning[sid])
              : product
                ? product.sub[lang]
                : t.endingDesc}
          </p>
          <ul className="ticks">
            {(
              info?.bullets || [
                l("Modell und Stückzahl", "Model and quantity", "型號與數量"),
                l(
                  "Zustand und Standort",
                  "Condition and location",
                  "狀況與所在地",
                ),
                t.upload,
              ]
            ).map((x) => (
              <li key={x}>
                <Check size={18} />
                {x}
              </li>
            ))}
          </ul>
          <a className="direct" href={"mailto:" + email}>
            <Mail size={19} />
            {email}
          </a>
          <a className="direct" href={"mailto:" + secondEmail}>
            <Mail size={19} />
            {secondEmail}
          </a>
          {whatsapp && (
            <a
              className="direct"
              href={whatsapp}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={19} />
              WhatsApp <ArrowUpRight size={15} />
            </a>
          )}
        </div>
        <InquiryForm
          t={t}
          lang={lang}
          initialType={
            ["sales", "export"].includes(sid)
              ? "buy"
              : ["office", "purchase", "leasing"].includes(sid)
                ? "sell"
                : "general"
          }
          serviceId={sid}
          category={product?.id || ""}
          formTitle={info?.formTitle}
        />
      </div>
    </section>
  );
}
function Brief({ ctx, sid }) {
  const { lang, t } = ctx,
    info = serviceDetails[sid][lang];
  return (
    <section className="section-space">
      <div className="site-shell split">
        <div>
          <Tag>{t.nav[3]}</Tag>
          <h2>{svc(sid).title[lang]}</h2>
          <p>{svc(sid).body[lang]}</p>
          <a className="direct" href="#enquiry">
            {info.formTitle} <ArrowDown size={17} />
          </a>
        </div>
        <div>
          {info.sections.map(([h, b], i) => (
            <article className="brief" key={h}>
              <small>0{i + 1}</small>
              <div>
                <h3>{h}</h3>
                <p>{b}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
function Guide({ ctx, sid }) {
  const { l, lang } = ctx;
  const [q, a] = guides[sid];
  return (
    <section className="section-space stock">
      <div className="site-shell split">
        <div>
          <Tag light>{svc(sid).title[lang]}</Tag>
          <h2>{l(...q)}</h2>
        </div>
        <div>
          <p>{l(...a)}</p>
          {["leasing", "purchase", "collection", "office"].includes(sid) && (
            <a
              className="btn btn-light"
              href={"/inventory-" + lang + ".csv"}
              download
            >
              {l(
                "CSV-Vorlage herunterladen",
                "Download inventory CSV",
                "下載 CSV 範本",
              )}{" "}
              <ArrowDown size={17} />
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
function Stock({ ctx }) {
  const { lang, l, page } = ctx,
    sell = page === "sell";
  const rows = sell
    ? [
        [
          l("Bestandsliste", "Inventory list", "設備清單"),
          l(
            "Eine Zeile pro Modell. Trennen Sie Geräte mit unterschiedlicher Ausstattung oder abweichendem Zustand.",
            "Use one row per model. Split different configurations or grades into separate lines.",
            "同型號請分列不同配置和機況，每一組各填一行。",
          ),
        ],
        [
          l("Standorte", "Pickup sites", "取貨地點"),
          l(
            "Je Standort bitte Postleitzahl, Etage, Aufzug und möglichen Abholzeitraum angeben.",
            "For each site, list the postcode, floor, lift access and collection window.",
            "請提供每個地點的郵遞區號、樓層、電梯及可取貨時段。",
          ),
        ],
        [
          l("Datenträger", "Storage media", "儲存媒體"),
          l(
            "Geben Sie vor der Übergabe an, welche Datenträger gelöscht werden sollen und ob Sie ein Löschzertifikat benötigen.",
            "Before handover, identify drives that need erasure and specify any certificate requirements.",
            "交接前請註明需要清除資料的磁碟及證明需求。",
          ),
        ],
      ]
    : [
        [
          l("Zielkonfiguration", "Target configuration", "目標規格"),
          l(
            "Nennen Sie Mindestanforderungen, akzeptable Alternativmodelle und die gewünschte Menge je Variante.",
            "Specify minimum requirements, acceptable substitutes and quantities per configuration.",
            "請提供最低規格、可接受的替代型號及各配置數量。",
          ),
        ],
        [
          l("Losgröße", "Lot composition", "批次組合"),
          l(
            "Benötigen Sie einheitliche Serien oder kommen gemischte Posten infrage? Geben Sie auch zulässige Gebrauchsspuren an.",
            "Tell us if you need a uniform batch or can accept mixed lots. Include limits on cosmetic wear.",
            "請說明是否接受混合批次，以及外觀磨損的容許程度。",
          ),
        ],
        [
          l("Zielort", "Destination", "目的地"),
          l(
            "Zielland, Lieferort und Zeitfenster helfen uns, Versand und Export für Ihr Angebot zu prüfen.",
            "Include the destination country, delivery site and timing so we can assess freight and export options.",
            "請提供目的國、交貨地點及時程，方便評估運輸與出口。",
          ),
        ],
      ];
  return (
    <section className="stock section-space">
      <div className="site-shell">
        <Tag light>{sell ? ctx.t.sellCta : ctx.t.wholesaleCta}</Tag>
        <h2>
          {sell
            ? l(
                "Bestand vorbereiten",
                "Prepare your stock list",
                "準備庫存清單",
              )
            : l("Einkauf planen", "Plan your order", "規劃採購")}
        </h2>
        <div className="columns">
          {rows.map(([a, b], i) => (
            <article key={a}>
              <small>0{i + 1}</small>
              <h3>{a}</h3>
              <p>{b}</p>
            </article>
          ))}
        </div>
        {sell && (
          <a
            href={"/inventory-" + lang + ".csv"}
            className="btn btn-light"
            download
          >
            {l(
              "CSV-Vorlage herunterladen",
              "Download inventory CSV",
              "下載 CSV 範本",
            )}{" "}
            <ArrowDown size={17} />
          </a>
        )}
      </div>
    </section>
  );
}
function Content({ ctx }) {
  const { lang, t, l, page, id, product, service, missing, trading } = ctx;
  const faq = (
    <FAQ
      t={{
        ...t,
        faq: t.faq.map((item, i) =>
          i === 4 ? [item[0], serviceDetails.export[lang].intro] : item,
        ),
      }}
    />
  );
  const end = <Ending lang={lang} t={t} />;
  if (missing)
    return (
      <div className="site-shell section-space">
        <h1>404</h1>
        <Button to={url(lang)}>{t.nav[0]}</Button>
      </div>
    );
  if (page === "impressum" || page === "privacy") return <Legal ctx={ctx} />;
  if (page === "home")
    return (
      <>
        <section className="home-hero">
          <div className="hero-motion-detail" aria-hidden="true"><span/><span/><span/></div>
          <div className="hero-texture" />
          <div className="hero-hardware" />
          <div className="hero-noise" />
          <div className="site-shell hero-layout">
            <div className="hero-copy">
              <Tag light>{t.eyebrow}</Tag>
              <h1>
                <span>{t.heroA}</span>
                <strong>{t.heroB}</strong>
              </h1>
              <p>{ctx.intro}</p>
              <div className="hero-actions">
                <Button to={url(lang, "sell")}>{t.sellCta}</Button>
                <Button to={url(lang, "wholesale")} outline>
                  {t.wholesaleCta}
                </Button>
              </div>
            </div>
            <MotionButton lang={lang}/>
          </div>
        </section>
        <div className="ticker-band" aria-hidden="true">
          <div className="ticker-track">
            {Array.from({ length: 4 }, (_, i) => (
              <span key={i}>
                MORVENTIC REMARKETING <b>◆</b> {t.nav[4]} <b>◆</b>{" "}
                {svc("export").title[lang]} <b>◆</b>
              </span>
            ))}
          </div>
        </div>
        <Trade ctx={ctx} />
        <Catalog ctx={ctx} ids={categoryData.map((c) => c.id)} />
        <ServicesCarousel lang={lang} />
        <TradeRoutes lang={lang}/>
        <Story ctx={ctx} />
        <Process t={t} />
        {faq}
        {end}
      </>
    );
  if (page === "about")
    return (
      <>
        <Hero ctx={ctx} anchor="company" />
        <Story ctx={ctx} />
        <Trade ctx={ctx} />
        <Process t={t} />
        <Directory ctx={ctx} ids={["leasing", "office", "export"]} />
        {faq}
        {end}
      </>
    );
  if (page === "contact")
    return (
      <>
        <Hero ctx={ctx} anchor="enquiry" />
        <Enquire ctx={ctx} />
        <Trade ctx={ctx} />
        {faq}
      </>
    );
  if (product)
    return (
      <>
        <Hero ctx={ctx} anchor="enquiry" />
        <ProductOverview product={product} lang={lang} />
        <Process t={t} />
        <Catalog
          ctx={ctx}
          ids={[1, 2, 3].map(
            (n) => categoryData[(categoryData.indexOf(product) + n) % 9].id,
          )}
        />
        <Enquire ctx={ctx} />
      </>
    );
  if (page === "products")
    return (
      <>
        <Hero ctx={ctx} anchor="catalog" />
        <Catalog ctx={ctx} />
        <Trade ctx={ctx} />
        <Process t={t} />
        {faq}
        {end}
      </>
    );
  if (service || trading) {
    const sid = id || (page === "sell" ? "purchase" : "sales");
    return (
      <>
        <Hero ctx={ctx} anchor="enquiry" />
        <Brief ctx={ctx} sid={sid} />
        {trading ? <Stock ctx={ctx} /> : <Guide ctx={ctx} sid={sid} />}
        <Catalog ctx={ctx} ids={focus[sid]} />
        <Directory ctx={ctx} ids={related[sid]} />
        <Enquire ctx={ctx} sid={sid} />
      </>
    );
  }
  return (
    <>
      <Hero ctx={ctx} anchor="directory" />
      <Directory ctx={ctx} />
      <Trade ctx={ctx} />
      <Process t={t} />
      {faq}
      <Enquire ctx={ctx} />
    </>
  );
}
export function App({ path }) {
  const ctx = resolve(path);
  return (
    <>
      <MotionController/>
      <Header lang={ctx.lang} page={ctx.page} id={ctx.id} />
      <main>
        <Content ctx={ctx} />
      </main>
      <Footer lang={ctx.lang} />
    </>
  );
}
