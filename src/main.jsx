import React, {useEffect, useState, useRef} from 'react';
import {createRoot} from 'react-dom/client';
import {copy, categoryData, languages, pageSlugs} from './i18n.js';
import './styles.css';

const ASSET='/assets/';
const fromPath = () => {
 const bits=window.location.pathname.split('/').filter(Boolean);
 return {lang:languages.includes(bits[0])?bits[0]:'de',page:pageSlugs.includes(bits[1])?bits[1]:'home'};
};
const href=(lang,page)=>`/${lang}${page==='home'?'':'/'+page}`;
const media=name=>`${ASSET}${name}`;
const arrow='↗';

function useAppear(){
 useEffect(()=>{
  const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('seen'); observer.unobserve(e.target)}}),{threshold:.12,rootMargin:'0px 0px -32px 0px'});
  document.querySelectorAll('.reveal').forEach(e=>observer.observe(e));
  return ()=>observer.disconnect();
 });
}
function App(){
 const [route,setRoute]=useState(fromPath);
 const [menu,setMenu]=useState(false);
 const [mega,setMega]=useState(false);
 const [scroll,setScroll]=useState(0);
 const lang=route.lang, page=route.page, t=copy[lang];
 useAppear();
 useEffect(()=>{const f=()=>{setRoute(fromPath());setMenu(false);setMega(false);window.scrollTo({top:0,behavior:'auto'})};window.addEventListener('popstate',f);return()=>window.removeEventListener('popstate',f)},[]);
 useEffect(()=>{const f=()=>setScroll(window.scrollY);window.addEventListener('scroll',f,{passive:true});return()=>window.removeEventListener('scroll',f)},[]);
 useEffect(()=>{document.documentElement.lang=lang==='zh'?'zh-Hant':lang;document.title=`${page==='home'?'Morventic Remarketing':t.pageTitles[page]+' | Morventic Remarketing'}`; const meta=document.querySelector('meta[name="description"]');if(meta)meta.content=t.pageIntros?.[page]||t.heroDesc},[lang,page]);
 const go=(p,l=lang)=>{history.pushState({},'',href(l,p));setRoute({lang:l,page:p});setMenu(false);setMega(false);window.scrollTo({top:0,behavior:'instant'})};
 const nav=['home','about','products','wholesale','sell','contact'];
 return <>
  <div className="top-strip"><span><span className="live-dot"/> {t.footerNote}</span><span className="top-strip-right"><a href="mailto:info@morventic.de">info@morventic.de</a><span>DE &nbsp;/&nbsp; EN &nbsp;/&nbsp; 繁體</span></span></div>
  <header className={`site-header ${scroll>55?'header-raised':''}`}>
   <div className="site-shell nav-inner">
    <a className="logo-link" href={href(lang,'home')} onClick={e=>{e.preventDefault();go('home')}} aria-label="Morventic Remarketing home"><img src={media('morventic-logo.png')} alt="Morventic Remarketing MR logo" /></a>
    <nav className="desktop-nav" aria-label="Main navigation">
     {nav.map((item,i)=><div className="nav-wrap" key={item} onMouseEnter={()=>item==='products'&&setMega(true)} onMouseLeave={()=>item==='products'&&setMega(false)}>
       <a href={href(lang,item)} className={`nav-link ${item===page?'is-active':''}`} onFocus={()=>item==='products'&&setMega(true)} onClick={e=>{e.preventDefault();go(item)}}>{t.nav[i]}{item==='products'&&<span className="nav-chevron">⌄</span>}</a>
      </div>)}
    </nav>
    <div className="header-actions"><div className="language-select" aria-label={t.lang}><span className="lang-globe">◉</span><select value={lang} onChange={e=>go(page,e.target.value)} aria-label={t.lang}><option value="de">DE</option><option value="en">EN</option><option value="zh">繁體</option></select></div><a className="btn btn-green header-cta" href={href(lang,'contact')} onClick={e=>{e.preventDefault();go('contact')}}>{t.contact}<span>{arrow}</span></a><button className="mobile-toggle" aria-label={t.menu} aria-expanded={menu} onClick={()=>setMenu(x=>!x)}><span/><span/><span/></button></div>
   </div>
   {mega&&<div className="mega-panel" onMouseEnter={()=>setMega(true)} onMouseLeave={()=>setMega(false)}><div className="site-shell mega-grid"><div className="mega-promo"><span>03 / 09</span><h3>{t.featuredTitle}</h3><p>{t.featuredDesc}</p><a href={href(lang,'products')} onClick={e=>{e.preventDefault();go('products')}}>{t.all} {arrow}</a></div><div className="mega-list"><span className="micro-label">MORVENTIC / HARDWARE</span>{categoryData.slice(0,5).map(c=><a key={c.id} href={href(lang,'products')} onClick={e=>{e.preventDefault();go('products')}}>{c.name[lang]}<span>↗</span></a>)}</div><div className="mega-list"><span className="micro-label">B2B / EUROPE</span>{categoryData.slice(5).map(c=><a key={c.id} href={href(lang,'products')} onClick={e=>{e.preventDefault();go('products')}}>{c.name[lang]}<span>↗</span></a>)}</div></div></div>}
   {menu&&<nav className="mobile-nav" aria-label="Mobile navigation">{nav.map((item,i)=><a key={item} href={href(lang,item)} onClick={e=>{e.preventDefault();go(item)}}>{t.nav[i]}<span>↗</span></a>)}<div className="mobile-langs">{languages.map(l=><button key={l} onClick={()=>go(page,l)} className={l===lang?'selected':''}>{l==='zh'?'繁體中文':l.toUpperCase()}</button>)}</div></nav>}
  </header>
  <main key={`${lang}-${page}`}>
   {page==='home'?<Home lang={lang} t={t} go={go}/>:<InnerPage page={page} lang={lang} t={t} go={go}/>}
  </main>
  <Footer lang={lang} t={t} go={go}/>
 </>;
}
function Tag({children,light=false}){return <div className={'section-kicker'+(light?' light':'')}><span className="kicker-diamond"/>{children}</div>}
function LinkButton({children,go,to,outline=false,light=false}){return <a href={href('de',to)} className={`btn ${outline?'btn-outline':light?'btn-light':'btn-green'}`} onClick={e=>{e.preventDefault();go(to)}}>{children}<span>{arrow}</span></a>}
function SectionHeader({label,title,subtitle,dark=false}){return <div className={`section-head reveal ${dark?'on-dark':''}`}><Tag light={dark}>{label}</Tag><h2>{title}</h2>{subtitle&&<p>{subtitle}</p>}</div>}
function Home({lang,t,go}){
 const [activeCat,setActiveCat]=useState('all');
 const list=activeCat==='all'?categoryData:categoryData.filter(c=>c.id===activeCat);
 const promos=[categoryData[0],categoryData[3],categoryData[2],categoryData[4]];
 return <>
  <section className="home-hero"><div className="hero-texture"/><div className="hero-hardware" aria-hidden="true"/><div className="hero-noise"/>
   <div className="site-shell hero-layout"><div className="hero-copy"><Tag light>{t.eyebrow}</Tag><h1><span>{t.heroA}</span><strong>{t.heroB}</strong></h1><p>{t.heroDesc}</p><div className="hero-actions"><LinkButton go={go} to="sell">{t.sellCta}</LinkButton><LinkButton go={go} to="products" outline>{t.all}</LinkButton></div><div className="hero-meta"><span>MR / 07</span><span>{t.heroMicro}</span></div></div><div className="hero-graphic"><div className="hero-graphic-label">MORVENTIC / B2B <span>↗</span></div><div className="hero-scan"/><span className="hero-big-num">07</span><div className="hero-graphic-bottom">EUROPE / HARDWARE / REMARKETING</div></div></div>
   <div className="hero-scroll" aria-hidden="true">{t.scroll}<span>↓</span></div>
  </section>
  <div className="ticker-band" aria-hidden="true"><div className="ticker-track">{Array.from({length:4},(_,i)=><span key={i}>MORVENTIC <b>◆</b> B2B WHOLESALE <b>◆</b> IT HARDWARE REMARKETING <b>◆</b></span>)}</div></div>
  <section className="promo-section section-space"><div className="site-shell"><div className="promo-top reveal"><Tag>{t.featuredLabel}</Tag><div className="line-grow"/><span>001 / 004</span></div><div className="promo-grid">{promos.map((c,i)=><a className={`promo-card promo-${i+1} reveal`} href={href(lang,'products')} onClick={e=>{e.preventDefault();go('products')}} key={c.id}><img src={media(c.img)} alt={c.name[lang]}/><div className="promo-card-overlay"/><div className="promo-card-content"><span>{String(i+1).padStart(2,'0')} / 04</span><h3>{t.promos[i][0]}</h3><p>{t.promos[i][1]}</p><span className="round-arrow">↗</span></div></a>)}</div></div></section>
  <section className="category-ticker"><div className="site-shell category-ticker-in"><span className="kicker-line">PRODUCT FOCUS</span><div className="cat-marquee">{categoryData.map(c=><button onClick={()=>{setActiveCat(c.id);document.getElementById('catalog')?.scrollIntoView({behavior:'smooth'})}} key={c.id}>{c.name[lang]}</button>)}</div></div></section>
  <section className="catalog-section section-space" id="catalog"><div className="site-shell"><SectionHeader label={t.featuredLabel} title={t.featuredTitle} subtitle={t.featuredDesc}/><div className="catalog-controls reveal"><div className="filter-pills"><button className={activeCat==='all'?'active':''} onClick={()=>setActiveCat('all')}>{t.all}</button>{categoryData.slice(0,4).map(c=><button key={c.id} className={activeCat===c.id?'active':''} onClick={()=>setActiveCat(c.id)}>{c.name[lang]}</button>)}</div><span className="catalog-count">{String(list.length).padStart(2,'0')} / 09</span></div><ProductCards list={list} lang={lang} t={t} go={go} limit={activeCat==='all'?6:null}/><div className="section-cta reveal"><LinkButton go={go} to="products" outline>{t.all}</LinkButton></div></div></section>
  <section className="story-section"><div className="site-shell story-grid"><div className="story-visual reveal"><img src={media('hero-hardware.webp')} alt="Enterprise rack servers and networking equipment"/><div className="story-visual-stamp">MR<span>REMARKETING</span></div><div className="story-visual-count">01 <small>/ COMPANY</small></div></div><div className="story-content reveal"><Tag>{t.aboutKicker}</Tag><h2>{t.aboutTitle}</h2><p>{t.aboutBody}</p><div className="story-quote">{t.aboutTag}</div><LinkButton go={go} to="about">{t.learn}</LinkButton></div></div></section>
  <section className="services-section section-space"><div className="site-shell"><SectionHeader label="B2B / MORVENTIC" title={t.valuesTitle}/><div className="services-grid">{t.values.map(([num,title,body],i)=><article key={num} className="service-tile reveal"><div className="service-head"><span>{num}</span><span className="tile-icon">{['↔','▣','◈','◎'][i]}</span></div><h3>{title}</h3><p>{body}</p><a href={href(lang,i===0?'sell':'wholesale')} onClick={e=>{e.preventDefault();go(i===0?'sell':'wholesale')}} aria-label={title}>↗</a></article>)}</div></div></section>
  <section className="feature-section"><div className="site-shell feature-grid"><div className="feature-copy reveal"><Tag light>{t.featureKicker}</Tag><h2>{t.featureTitle}</h2><p>{t.aboutBody}</p><LinkButton go={go} to="wholesale" light>{t.wholesaleCta}</LinkButton></div><div className="feature-list">{t.features.map(([title,body],i)=><div className="feature-item reveal" key={title}><span>0{i+1}</span><div><h3>{title}</h3><p>{body}</p></div><b>↗</b></div>)}</div></div></section>
  <section className="latest-section section-space"><div className="site-shell"><SectionHeader label={t.categoriesTitle} title={t.categoriesTitle} subtitle={t.categoriesDesc}/><ProductCards list={categoryData.slice(3)} lang={lang} t={t} go={go}/></div></section>
  <section className="process-section section-space"><div className="site-shell"><SectionHeader label={t.processKicker} title={t.processTitle}/><div className="process-row">{t.steps.map(([num,title,desc])=><div className="process-cell reveal" key={num}><span className="process-num">{num}</span><span className="process-rule"/><h3>{title}</h3><p>{desc}</p></div>)}</div></div></section>
  <FAQ t={t}/>
  <Ending lang={lang} t={t} go={go}/>
 </>;
}
function ProductCards({list,lang,t,go,limit}){return <div className="products-grid">{(limit?list.slice(0,limit):list).map((c,i)=><article className="product-card reveal" key={c.id}><a href={href(lang,'contact')} onClick={e=>{e.preventDefault();go('contact')}} className="product-image"><span className="prod-badge">MR / {c.code}</span><img src={media(c.img)} loading="lazy" alt={c.name[lang]}/><span className="product-arrow">↗</span></a><div className="prod-caption"><div><span className="prod-code">{c.sub[lang]}</span><h3>{c.name[lang]}</h3><p>{t.noPrice}</p></div><a href={href(lang,'contact')} onClick={e=>{e.preventDefault();go('contact')}} aria-label={t.contact} className="prod-link">↗</a></div></article>)}</div>}
function FAQ({t}){const [open,setOpen]=useState(0);return <section className="faq-section section-space"><div className="site-shell faq-grid"><div className="faq-intro reveal"><Tag>FAQ / MORVENTIC</Tag><h2>{t.faqTitle}</h2><p>{t.pageIntros.contact}</p><span className="faq-mark">?</span></div><div className="faq-rows">{t.faq.map(([q,a],i)=><div key={q} className={'faq-item reveal '+(open===i?'expanded':'')}><button aria-expanded={open===i} onClick={()=>setOpen(open===i?-1:i)}><span className="faq-n">{String(i+1).padStart(2,'0')}</span><strong>{q}</strong><span className="faq-cross">{open===i?'−':'+'}</span></button>{open===i&&<p>{a}</p>}</div>)}</div></div></section>}
function Ending({lang,t,go}){return <section className="ending-section"><div className="site-shell ending-inner"><div><Tag light>{t.endingKicker}</Tag><h2>{t.endingTitle}</h2><p>{t.endingDesc}</p></div><a className="btn btn-light" href={href(lang,'contact')} onClick={e=>{e.preventDefault();go('contact')}}>{t.contact}<span>↗</span></a></div></section>}

function InnerPage({page,lang,t,go}){
 const heading=t.pageTitles[page]||t.nav[0],intro=t.pageIntros[page]||t.heroDesc;
 const bannerImg=['products','wholesale'].includes(page)?'product-servers.webp':page==='sell'?'product-ram.webp':'hero-hardware.webp';
 return <>
  <section className="inner-hero"><div className="site-shell inner-hero-body"><div className="inner-hero-content"><Tag light>MORVENTIC / {page.toUpperCase()}</Tag><h1>{heading}</h1><p>{intro}</p><span className="breadcrumb">MORVENTIC &nbsp; / &nbsp; {heading}</span></div><img src={media(bannerImg)} alt="Morventic IT hardware" aria-hidden="true" /></div></section>
  {page==='products'&&<section className="page-section section-space"><div className="site-shell"><SectionHeader label={t.featuredLabel} title={t.categoriesTitle} subtitle={t.categoriesDesc}/><ProductCards list={categoryData} lang={lang} t={t} go={go}/><div className="section-cta"><LinkButton go={go} to="wholesale">{t.wholesaleCta}</LinkButton></div></div></section>}
  {page==='about'&&<><section className="story-section page-story"><div className="site-shell story-grid"><div className="story-visual reveal"><img src={media('hero-hardware.webp')} alt="Enterprise IT servers"/><div className="story-visual-stamp">MR<span>REMARKETING</span></div></div><div className="story-content reveal"><Tag>{t.aboutKicker}</Tag><h2>{t.aboutTitle}</h2><p>{t.aboutBody}</p><div className="story-quote">{t.aboutTag}</div></div></div></section><section className="services-section section-space"><div className="site-shell"><SectionHeader label="MORVENTIC" title={t.valuesTitle}/><div className="services-grid">{t.values.map(([num,title,body])=><article key={num} className="service-tile reveal"><div className="service-head"><span>{num}</span><span>◈</span></div><h3>{title}</h3><p>{body}</p></article>)}</div></div></section><Ending lang={lang} t={t} go={go}/></>}
  {(page==='wholesale'||page==='sell'||page==='contact')&&<section className="form-page section-space"><div className="site-shell form-page-grid"><div className="form-page-info reveal"><Tag>{t.contactLead}</Tag><h2>{page==='sell'?t.sellCta:page==='wholesale'?t.wholesaleCta:t.contact}</h2><p>{intro}</p><div className="form-info-lines"><div><span>01 /</span>{t.steps[0][2]}</div><div><span>02 /</span>{t.steps[1][2]}</div><div><span>03 /</span>{t.steps[2][2]}</div></div><a href="mailto:info@morventic.de" className="contact-email">info@morventic.de ↗</a></div><InquiryForm key={`${lang}-${page}`} lang={lang} t={t} initialType={page==='sell'?'sell':page==='wholesale'?'buy':'general'}/></div></section>}
  {page==='impressum'&&<section className="legal-section site-shell"><h2>{heading}</h2><p>{t.legalDraft}</p><div className="legal-info"><h3>Morventic Remarketing</h3><p>{lang==='de'?'Einzelunternehmen · Deutschland':lang==='en'?'Sole proprietorship · Germany':'個人獨資企業 · 德國'}</p><p>info@morventic.de</p><p className="legal-pending">{lang==='de'?'[Inhabername, ladungsfähige Anschrift, Steuerdaten ergänzen]':lang==='en'?'[Add verified owner name, address and required registration/tax information]':'[請補充業主姓名、地址及必要登記／稅務資料]'}</p></div></section>}
  {page==='privacy'&&<section className="legal-section site-shell"><h2>{heading}</h2><p>{t.privacyDraft}</p><h3>{lang==='de'?'Verantwortlicher':lang==='en'?'Controller':'資料管理者'}</h3><p>Morventic Remarketing · info@morventic.de</p><h3>{lang==='de'?'Kontaktanfragen':lang==='en'?'Contact enquiries':'聯絡詢問'}</h3><p>{lang==='de'?'Für die Bearbeitung von Anfragen können Firma, Name, geschäftliche Kontaktdaten und die von Ihnen übermittelten Hardwareangaben verarbeitet werden. Eine rechtliche Prüfung der endgültigen Version ist vor Veröffentlichung erforderlich.':lang==='en'?'Company, name, business contact details and hardware information may be processed to respond to enquiries. The final version needs legal review before publication.':'為回應詢問，可能處理公司名稱、聯絡人、商務聯絡資料及設備資訊。正式發布前須完成法律審查。'}</p></section>}
  {page==='products'&&<Ending lang={lang} t={t} go={go}/>}
 </>;
}
function InquiryForm({lang,t,initialType='general'}){
 const [form,setForm]=useState({type:initialType,company:'',person:'',email:'',phone:'',category:'',quantity:'',condition:'',message:'',consent:false,website:''});
 const [files,setFiles]=useState([]);const [state,setState]=useState('idle');const [error,setError]=useState('');
 const fileRef=useRef();
 const update=(k,v)=>setForm(s=>({...s,[k]:v}));
 const validateFiles=(list)=>{const ok=new Set(['jpg','jpeg','png','webp','pdf','csv','xlsx']);const array=[...list];if(array.length>4||array.reduce((n,f)=>n+f.size,0)>3*1024*1024||array.some(f=>!ok.has(f.name.split('.').pop().toLowerCase()))){setError(t.uploadHint);setFiles([]);if(fileRef.current)fileRef.current.value='';return;}setError('');setFiles(array)};
 const fallbackText=()=>{const cat=categoryData.find(c=>c.id===form.category)?.name[lang]||form.category;return [`Morventic Remarketing | ${form.type}`,`${t.company}: ${form.company}`,`${t.person}: ${form.person}`,`${t.email}: ${form.email}`,`${t.phone}: ${form.phone}`,`${t.category}: ${cat}`,`${t.quantity}: ${form.quantity}`,`${t.condition}: ${form.condition}`,`${t.message}: ${form.message}`,`${t.upload}: ${files.map(f=>f.name).join(', ')} (please attach manually)`].join('\n');};
 const emailDraft=()=>{const url=`mailto:info@morventic.de?subject=${encodeURIComponent('Morventic B2B inquiry - '+form.company)}&body=${encodeURIComponent(fallbackText())}`;window.location.href=url};
 const onSubmit=async(e)=>{
  e.preventDefault();setError('');
  if(!form.company.trim()||!form.person.trim()||!/^\S+@\S+\.\S+$/.test(form.email)||!form.message.trim()||!form.consent){setError(t.invalid);return;}
  if(form.website){return;}
  setState('sending');
  try{
   const attachments=await Promise.all(files.map(async f=>({filename:f.name,content:await new Promise((resolve,reject)=>{let reader=new FileReader();reader.onload=()=>resolve(String(reader.result).split(',')[1]);reader.onerror=reject;reader.readAsDataURL(f)})})));
   const res=await fetch('/api/inquiry',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...form,language:lang,attachments})});const data=await res.json().catch(()=>({}));
   if(res.ok&&data.ok){setState('sent');setFiles([]);setForm({type:initialType,company:'',person:'',email:'',phone:'',category:'',quantity:'',condition:'',message:'',consent:false,website:''}); if(fileRef.current)fileRef.current.value='';}
   else{setState('fallback');setError(res.status===503?t.notReady:(data.error||t.serverError));}
  }catch(ex){setState('fallback');setError(t.serverError)}
 };
 return <form className="inquiry-form reveal" onSubmit={onSubmit} noValidate><div className="form-top"><span>MR / BUSINESS</span><span>↗</span></div><h2>{t.formTitle}</h2><p>{t.formSub}</p>
  <div className="form-grid"><label className="field-full">{t.type}<select value={form.type} onChange={e=>update('type',e.target.value)}><option value="buy">{t.typeOptions[0]}</option><option value="sell">{t.typeOptions[1]}</option><option value="general">{t.typeOptions[2]}</option></select></label>
  <label>{t.company} *<input required autoComplete="organization" value={form.company} onChange={e=>update('company',e.target.value)} placeholder={t.company}/></label>
  <label>{t.person} *<input required autoComplete="name" value={form.person} onChange={e=>update('person',e.target.value)} placeholder={t.person}/></label>
  <label>{t.email} *<input required type="email" autoComplete="email" value={form.email} onChange={e=>update('email',e.target.value)} placeholder="name@company.de"/></label>
  <label>{t.phone}<input type="tel" autoComplete="tel" value={form.phone} onChange={e=>update('phone',e.target.value)} placeholder="+49 …"/></label>
  <label>{t.category}<select value={form.category} onChange={e=>update('category',e.target.value)}><option value="">{t.select}</option>{categoryData.map(c=><option key={c.id} value={c.id}>{c.name[lang]}</option>)}</select></label>
  <label>{t.quantity}<input type="number" min="1" max="100000000" value={form.quantity} onChange={e=>update('quantity',e.target.value)} placeholder={t.amount}/></label>
  <label className="field-full">{t.condition}<select value={form.condition} onChange={e=>update('condition',e.target.value)}>{t.conditionOptions.map((c,i)=><option key={c} value={i===0?'':c}>{c}</option>)}</select></label>
  <label className="field-full">{t.message} *<textarea required rows="5" value={form.message} onChange={e=>update('message',e.target.value)} placeholder={t.messagePlaceholder}/></label>
  <label className="field-full upload-zone"><span className="upload-title">＋ &nbsp;{t.upload}</span><small>{t.uploadHint}</small><input ref={fileRef} type="file" multiple accept=".jpg,.jpeg,.png,.webp,.pdf,.csv,.xlsx" onChange={e=>validateFiles(e.target.files)}/>{files.length>0&&<small className="upload-items">{t.uploadSelected}: {files.map(f=>f.name).join(', ')}</small>}</label>
  <label className="field-full consent"><input type="checkbox" checked={form.consent} onChange={e=>update('consent',e.target.checked)}/><span>{t.consent}</span></label><input className="honey" aria-hidden="true" tabIndex="-1" autoComplete="off" name="website" value={form.website} onChange={e=>update('website',e.target.value)}/></div>
  {error&&<div className="form-alert" role="alert">{error}</div>}{state==='sent'&&<div className="form-success" role="status">✓ {t.ok}</div>}
  <div className="form-actions"><button disabled={state==='sending'} className="btn btn-green" type="submit">{state==='sending'?t.submitting:t.submit}<span>↗</span></button>{state==='fallback'&&<button className="btn btn-outline" type="button" onClick={emailDraft}>{t.fallback} ↗</button>}</div>
  <div className="form-foot">MORVENTIC / GERMANY & EU <span>info@morventic.de</span></div>
 </form>;
}
function Footer({lang,t,go}){return <footer className="footer"><div className="site-shell"><div className="footer-upper"><div className="footer-about"><a href={href(lang,'home')} onClick={e=>{e.preventDefault();go('home')}}><img src={media('morventic-logo-dark.svg')} alt="Morventic Remarketing"/></a><p>{t.footerDesc}</p><div className="footer-social"><span>DE</span><span>EU</span><span>B2B</span></div></div><div className="footer-col"><h3>{t.footerNav}</h3>{['home','about','products','wholesale','sell','contact'].map((k,i)=><a key={k} href={href(lang,k)} onClick={e=>{e.preventDefault();go(k)}}>{t.nav[i]}</a>)}</div><div className="footer-col"><h3>{t.footerCat}</h3>{categoryData.slice(0,6).map(c=><a key={c.id} href={href(lang,'products')} onClick={e=>{e.preventDefault();go('products')}}>{c.name[lang]}</a>)}</div><div className="footer-col footer-contact"><h3>{t.footerContact}</h3><a href="mailto:info@morventic.de">info@morventic.de</a><p>{t.footerNote}</p><p>{t.noShop}</p></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} MORVENTIC REMARKETING</span><span>{t.footerNote}</span><div><a href={href(lang,'impressum')} onClick={e=>{e.preventDefault();go('impressum')}}>{lang==='de'?'Impressum':lang==='en'?'Legal Notice':'法律聲明'}</a><a href={href(lang,'privacy')} onClick={e=>{e.preventDefault();go('privacy')}}>{lang==='de'?'Datenschutz':lang==='en'?'Privacy':'隱私權'}</a></div></div></div></footer>}

createRoot(document.getElementById('root')).render(<App/>);
