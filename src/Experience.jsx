import React, { useEffect, useState } from "react";
import { local, url } from "./navigation";

export function MotionController() {
  useEffect(() => {
    const root = document.documentElement;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    let paused = false;
    try {
      paused = localStorage.getItem("mr-motion-paused") === "true";
    } catch {}
    const apply = () => {
      root.dataset.motion = paused || media.matches ? "off" : "on";
    };
    const toggle = () => {
      paused = !paused;
      try {
        localStorage.setItem("mr-motion-paused", String(paused));
      } catch {}
      apply();
    };
    window.addEventListener("mr-toggle-motion", toggle);
    media.addEventListener("change", apply);
    apply();
    return () => {
      window.removeEventListener("mr-toggle-motion", toggle);
      media.removeEventListener("change", apply);
      delete root.dataset.motion;
    };
  }, []);
  return null;
}
export function TradeRoutes({ lang, detail }) {
  const l = local(lang);
  return (
    <section className="trade-routes section-space">
      <div className="site-shell routes-layout">
        <div>
          <div className="section-kicker">
            <span className="kicker-diamond" /> B2B / EXPORT
          </div>
          <h2>
            {l(
              "IT-Hardware über Grenzen hinweg.",
              "IT hardware across borders.",
              "跨境 IT 硬體交易。",
            )}
          </h2>
          <p>
            {l(
              "Von der Bestandsprüfung bis zur vereinbarten Ausfuhr unterstützen wir Geschäftskunden bei internationalen Hardwareposten.",
              "From inventory review to agreed export arrangements, we support business customers trading hardware in bulk internationally.",
              "從庫存審查到約定出口安排，我們協助企業客戶進行國際硬體大宗交易。",
            )}
          </p>
          <a
            className="btn btn-green"
            href={detail ? "#enquiry" : url(lang, "services", "export")}
          >
            {detail
              ? l("Export anfragen", "Request export quote", "出口詢價")
              : l("Export ansehen", "Explore export", "探索出口服務")}{" "}
            ↗
          </a>
        </div>
        <div className="route-art" aria-hidden="true">
          <svg className="route-globe" viewBox="0 0 480 350" fill="none">
            <defs>
              <radialGradient id="earth" cx=".32" cy=".22" r=".8">
                <stop stopColor="#297723" />
                <stop offset=".7" stopColor="#103b0d" />
                <stop offset="1" stopColor="#081e06" />
              </radialGradient>
              <pattern
                id="land"
                width="4.6"
                height="4.6"
                patternUnits="userSpaceOnUse"
              >
                <circle cx="2.3" cy="2.3" r="1.55" fill="#9aef94" />
              </pattern>
              <clipPath id="horizon">
                <circle cx="240" cy="175" r="146" />
              </clipPath>
            </defs>
            <circle
              cx="240"
              cy="175"
              r="158"
              stroke="#9ff29a"
              strokeOpacity=".18"
              strokeDasharray="2 6"
            />
            <circle
              cx="240"
              cy="175"
              r="146"
              fill="url(#earth)"
              stroke="#7cd875"
            />
            <g clipPath="url(#horizon)">
              <g stroke="#bff7bb" opacity=".18" strokeWidth=".75">
                {[45, 90, 126].map((r) => (
                  <ellipse key={r} cx="240" cy="175" rx={r} ry="146" />
                ))}
                {[65, 91, 128, 175, 222, 259, 285].map((y) => (
                  <path key={y} d={"M80 " + y + "h320"} />
                ))}
              </g>
              <g className="earth-map-track" fill="url(#land)">
                {[0, 360].map((offset) => (
                  <g key={offset} transform={`translate(${offset} 0)`}>
                <path d="M86 85L142 55 174 68 158 87 168 104 144 121 137 137 122 140 119 156 139 174 117 168 98 140ZM160 49L213 29 191 74 170 78ZM131 171L155 177 180 193 171 216 154 230 144 272 132 252 135 222 117 199Z" />
                <path d="M207 127L241 127 259 147 273 172 289 172 268 199 269 218 249 251 234 252 230 226 219 205 220 182 194 179 181 164 188 145ZM211 121L198 118 208 105 228 99 215 87 229 64 250 58 248 82 271 69 287 79 303 63 330 70 338 55 397 88 381 133 362 135 352 165 338 154 340 184 322 167 316 148 296 180 286 149 267 142 273 154 262 161 246 124 232 118 225 109ZM193 106L195 92 202 99 202 107ZM273 244L279 217 285 222 279 243ZM341 222L359 205 380 217 379 240 367 258 345 241 323 247 321 231ZM325 188L367 193 355 200 334 198Z" />
                  </g>
                ))}
              </g>
            </g>
            <ellipse
              cx="240"
              cy="175"
              rx="219"
              ry="73"
              transform="rotate(-21 240 175)"
              stroke="#76ed6d"
              strokeWidth=".8"
              opacity=".42"
            />
            {[
              [143, 116, 172, 27],
              [351, 138, 321, 10],
              [245, 229, 314, 146],
              [156, 193, 145, 95],
            ].map(([x, y, a, b], i) => {
              const path = "M224 100 Q" + a + " " + b + " " + x + " " + y;
              return (
                <g key={x}>
                  <path
                    d={path}
                    stroke="#e3fbe2"
                    strokeWidth="1.6"
                    opacity=".7"
                  />
                  <path
                    d={path}
                    className="signal"
                    pathLength="100"
                    stroke="#97f191"
                    strokeLinecap="round"
                    strokeWidth="3"
                    style={{ animationDelay: -i * 1.3 + "s" }}
                  />
                  <circle cx={x} cy={y} r="7" fill="#ccf8c9" opacity=".28" />
                  <circle cx={x} cy={y} r="3" fill="white" />
                </g>
              );
            })}
            <circle
              cx="224"
              cy="100"
              r="12"
              fill="#a4f39f"
              opacity=".28"
              className="hub"
            />
            <circle cx="224" cy="100" r="5" fill="#eaffb7" />
          </svg>
        </div>
      </div>
    </section>
  );
}
