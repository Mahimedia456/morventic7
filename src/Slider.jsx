import React, { useEffect, useState, useRef } from "react";
import { Pause, Play, ChevronRight, ChevronLeft } from "lucide-react";
import { local } from "./navigation";
export function Showcase({ lang, children }) {
  const l = local(lang),
    root = useRef(null),
    [index, set] = useState(0),
    [paused, pause] = useState(true),
    [visible, show] = useState(false),
    [held, hold] = useState(false);
  const slides = [
    [
      "hero-hardware",
      l("Server & Speicher", "Servers & storage", "伺服器與儲存"),
    ],
    ["fleet", l("Leasing-Rückläufer", "Leasing returns", "租賃退回設備")],
    ["export", l("Internationaler Export", "International export", "國際出口")],
  ];
  useEffect(() => {
    const sync = () => pause(document.documentElement.dataset.motion !== "on");
    const mo = new MutationObserver(sync);
    mo.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-motion"],
    });
    sync();
    let inside = false;
    const update = () => show(inside && !document.hidden);
    const io = new IntersectionObserver(([e]) => {
      inside = e.isIntersecting;
      update();
    });
    io.observe(root.current);
    document.addEventListener("visibilitychange", update);
    return () => {
      mo.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", update);
    };
  }, []);
  useEffect(() => {
    if (!visible || held || paused) return;
    const timer = setTimeout(() => set((i) => (i + 1) % 3), 8000);
    return () => clearTimeout(timer);
  }, [index, held, visible, paused]);
  const move = (d) => set((i) => (i + d + 3) % 3);
  const label = paused
    ? l("Animationen fortsetzen", "Resume motion", "恢復動畫")
    : l("Animationen pausieren", "Pause motion", "暫停動畫");
  return (
    <section ref={root} className="home-hero showcase">
      <div className="hero-texture" />
      {slides.map(([src], i) => (
        <div
          key={src}
          aria-hidden="true"
          className={"hero-hardware shot" + (i === index ? " current" : "")}
          style={{ backgroundImage: "url(/assets/" + src + ".webp)" }}
        />
      ))}
      <div className="site-shell hero-layout">{children}</div>
      <div className="site-shell deck">
        <div
          className="deck-inner"
          onPointerEnter={(e) => {
            if (e.pointerType === "mouse") hold(true);
          }}
          onPointerLeave={() => hold(false)}
          onFocus={(e) => {
            if (e.target.matches(":focus-visible")) hold(true);
          }}
          onBlur={() => hold(false)}
        >
          <span className="shot-label" key={index}>
            <b>0{index + 1} / 03</b> {slides[index][1]}
          </span>
          <button
            onClick={() => move(-1)}
            aria-label={l("Vorheriges Bild", "Previous image", "上一張")}
          >
            <ChevronLeft />
          </button>
          <button
            className="pause-shot"
            onClick={() => {
              hold(false);
              window.dispatchEvent(new Event("mr-toggle-motion"));
            }}
            aria-label={label}
            title={label}
          >
            {paused ? <Play /> : <Pause />}
          </button>
          <button
            onClick={() => move(1)}
            aria-label={l("Nächstes Bild", "Next image", "下一張")}
          >
            <ChevronRight />
          </button>
        </div>
      </div>
    </section>
  );
}
