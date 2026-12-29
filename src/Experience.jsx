import React, {useEffect,useState} from "react";
import {local,url} from "./navigation";

export function MotionController(){
  useEffect(()=>{
    const root=document.documentElement;
    const media=window.matchMedia("(prefers-reduced-motion: reduce)");
    let paused=false;
    try{paused=localStorage.getItem("mr-motion-paused")==="true"}catch{}
    const apply=()=>{root.dataset.motion=paused||media.matches?"off":"on"};
    const toggle=()=>{paused=!paused;try{localStorage.setItem("mr-motion-paused",String(paused))}catch{} apply()};
    window.addEventListener("mr-toggle-motion",toggle);
    media.addEventListener("change",apply);apply();
    return ()=>{window.removeEventListener("mr-toggle-motion",toggle);media.removeEventListener("change",apply);delete root.dataset.motion};
  },[]);
  return null;
}
export function MotionButton({lang}){
  const l=local(lang);
  const [paused,setPaused]=useState(false);
  useEffect(()=>{
    try{setPaused(localStorage.getItem("mr-motion-paused")==="true")}catch{}
    const observer=new MutationObserver(()=>setPaused(document.documentElement.dataset.motion==="off"));
    observer.observe(document.documentElement,{attributes:true,attributeFilter:["data-motion"]});
    setPaused(document.documentElement.dataset.motion==="off");
    return ()=>observer.disconnect();
  },[]);
  return <button className="motion-toggle" type="button" aria-pressed={paused} onClick={()=>{
    if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
    window.dispatchEvent(new Event("mr-toggle-motion"));
  }}>{paused?l("Animationen fortsetzen","Resume motion","恢復動畫"):l("Animationen pausieren","Pause motion","暫停動畫")}</button>;
}
export function TradeRoutes({lang}){
  const l=local(lang);
  return <section className="trade-routes section-space">
    <div className="site-shell routes-layout">
      <div><div className="section-kicker"><span className="kicker-diamond"/> B2B / EXPORT</div>
      <h2>{l("IT-Hardware über Grenzen hinweg.","IT hardware across borders.","跨境 IT 硬體交易。")}</h2>
      <p>{l("Von der Bestandsprüfung bis zur vereinbarten Ausfuhr unterstützen wir Geschäftskunden bei internationalen Hardwareposten.","From inventory review to agreed export arrangements, we support business customers trading hardware in bulk internationally.","從庫存審查到約定出口安排，我們協助企業客戶進行國際硬體大宗交易。")}</p>
      <a className="btn btn-green" href={url(lang,"services","export")}>{l("Export ansehen","Explore export","探索出口服務")} ↗</a></div>
      <div className="route-art" aria-hidden="true">
        <svg viewBox="0 0 520 300" fill="none">
          <defs><pattern id="mr-dots" width="12" height="12" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="1.6" fill="#73c99a"/></pattern><clipPath id="mr-globe"><circle cx="263" cy="150" r="128"/></clipPath></defs>
          <circle cx="263" cy="150" r="128" fill="url(#mr-dots)" opacity=".55"/>
          <g clipPath="url(#mr-globe)" stroke="#79cda0" opacity=".45">
          <ellipse cx="263" cy="150" rx="65" ry="128"/><ellipse cx="263" cy="150" rx="112" ry="128"/>
          <ellipse cx="263" cy="150" rx="128" ry="65"/><path d="M135 150H391M263 22V278"/></g>
          <g stroke="#9bf6bc" strokeWidth="2.5" className="route-path">
            <path d="M220 98 Q302 4 365 136"/><path d="M220 98 Q122 54 155 194"/><path d="M220 98 Q292 143 297 242"/>
          </g>
          {[[220,98],[365,136],[155,194],[297,242]].map(([cx,cy])=><g key={cx}><circle cx={cx} cy={cy} r="9" fill="#88efac" opacity=".2"/><circle cx={cx} cy={cy} r="4" fill="#aafdc8"/></g>)}
        </svg>
        <small>{l("Illustration · B2B-Export","Illustration · B2B export","示意圖 · B2B 出口")}</small>
      </div>
    </div>
  </section>;
}
