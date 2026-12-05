"use client";

/* Portada desde la propuesta de diseno (ciudades.html). */

import React from "react";
import { useIdioma, useTitulo } from "../idioma";
import ListaEspera from "../ListaEspera";

export default function Ciudades() {
  const { t } = useIdioma();
  useTitulo("Urbont · Ciudades", "Urbont · Cities");
  return (
    <main>
      <section className="phead">
        <div className="wrap">
          <div className="cmap">
            <div className="cmap-tx">
              <span className="ey enter" style={{ "--d": "150ms" } as React.CSSProperties}>{t("Cobertura", "Coverage")}</span>
              <h1 className="h1 enter cmap-h1" style={{ "--d": "270ms" } as React.CSSProperties}>
                <span>{t("Operando en Miami,", "Operating in Miami,")}</span>
                {" "}
                <span className="g">{t("expandiéndonos al mundo", "expanding worldwide")}</span>
              </h1>
              <p className="lead enter" style={{ "--d": "390ms" } as React.CSSProperties}>{t("Comenzamos en Miami, Florida — y esto es solo el inicio. Urbont tiene planes de expansión a las principales ciudades de Estados Unidos y Latinoamérica.", "We started in Miami, Florida — and this is just the beginning. Urbont has expansion plans for major cities across the US and Latin America.")}</p>
            </div>
            <div className="cmap-map enter" style={{ "--d": "300ms" } as React.CSSProperties} role="img" aria-label={t("Mapa de Estados Unidos con Miami como ciudad principal de Urbont", "Map of the United States with Miami as Urbont's main city")}>
              <svg viewBox="0 0 940 520" aria-hidden="true">
                <defs>
                  <pattern id="cm-dots" width="11" height="11" patternUnits="userSpaceOnUse">
                    <circle className="cm-dot" cx="5.5" cy="5.5" r="2.2" />
                  </pattern>
                  <clipPath id="cm-us">
                    <polygon points="5,32 16,74 14,140 9,192 19,220 41,256 70,308 103,320 125,350 163,346 221,374 265,374 292,364 324,408 348,420 373,404 403,450 436,482 436,444 458,428 490,408 537,414 562,420 559,396 585,392 608,392 632,406 648,400 664,420 670,450 683,478 697,496 709,484 711,466 702,432 690,402 689,386 697,360 724,336 744,322 766,300 782,288 774,262 776,242 790,230 806,206 807,188 837,180 860,168 869,164 860,146 866,126 885,116 916,104 904,58 882,52 869,66 845,100 795,100 766,116 727,134 727,144 672,166 662,160 673,140 672,94 638,70 585,40 559,40 471,20 32,20 27,34" />
                  </clipPath>
                  <radialGradient id="cm-glow">
                    <stop offset="0" stopColor="#D2AE6A" stopOpacity=".55" />
                    <stop offset="1" stopColor="#D2AE6A" stopOpacity="0" />
                  </radialGradient>
                </defs>
                <rect width="940" height="520" fill="url(#cm-dots)" clipPath="url(#cm-us)" />
                <circle cx="708" cy="485" r="110" fill="url(#cm-glow)" />
                <g className="cm-routes">
                  <path d="M708 485 Q715 452 689 429" />
                  <path d="M708 485 Q682 455 672 441" />
                  <path d="M708 485 Q705 395 642 325" />
                  <path d="M708 485 Q590 385 468 405" />
                  <path d="M708 485 Q590 340 446 344" />
                  <path d="M708 485 Q610 320 590 162" />
                  <path d="M708 485 Q800 330 806 186" />
                  <path d="M708 485 Q400 250 107 319" />
                </g>
                <g className="cm-pts">
                  <circle cx="709" cy="474" r="4.5" />
                  <circle cx="689" cy="429" r="4.5" />
                  <circle cx="672" cy="441" r="4.5" />
                  <circle cx="642" cy="325" r="4.5" />
                  <circle cx="468" cy="405" r="4.5" />
                  <circle cx="446" cy="344" r="4.5" />
                  <circle cx="590" cy="162" r="4.5" />
                  <circle cx="806" cy="186" r="4.5" />
                  <circle cx="107" cy="319" r="4.5" />
                </g>
              </svg>
              <span className="cm-lb fll" style={{ left: "75.4%", top: "89.6%" }}>Fort Lauderdale</span>
              <span className="cm-lb" style={{ left: "73.3%", top: "82.5%" }}>Orlando</span>
              <span className="cm-lb l" style={{ left: "71.5%", top: "84.8%" }}>Tampa</span>
              <span className="cm-lb" style={{ left: "68.3%", top: "62.5%" }}>Atlanta</span>
              <span className="cm-lb" style={{ left: "49.8%", top: "77.9%" }}>Houston</span>
              <span className="cm-lb" style={{ left: "47.4%", top: "66.2%" }}>Dallas</span>
              <span className="cm-lb" style={{ left: "62.8%", top: "31.2%" }}>Chicago</span>
              <span className="cm-lb" style={{ left: "85.7%", top: "35.8%" }}>New York</span>
              <span className="cm-lb" style={{ left: "11.4%", top: "61.3%" }}>Los Angeles</span>
              <span className="cm-mia" style={{ left: "75.3%", top: "93.3%" }}>
                <span className="cm-pin" aria-hidden="true">
                  <i />
                  <i />
                </span>
                <span className="cm-tag">
                  <b>Miami</b>
                  <small>{t("Ciudad principal · Operando", "Main city · Now operating")}</small>
                </span>
              </span>
            </div>
          </div>
          <div className="cities">
            <div className="ph" data-rv="clip" style={{ minHeight: "460px", display: "flex", flexDirection: "column", justifyContent: "flex-end" }}>
              <img src="/sitio/banco-de-fotos/07_miami-beach-artdeco/urbont_miami-beach-artdeco_02_pexels-32219682.jpg" alt="" />
              <div style={{ position: "absolute", inset: "0", background: "linear-gradient(180deg, rgba(6,13,20,0.05) 25%, rgba(6,13,20,0.92) 100%)" }} />
              <div className="on-dark" style={{ position: "relative", padding: "24px", display: "flex", flexDirection: "column", gap: "14px" }}>
                <span style={{ alignSelf: "flex-start", padding: "6px 12px", borderRadius: "999px", background: "var(--green)", color: "#052014", fontSize: "12px", fontWeight: "800", letterSpacing: "0.08em" }}>{t("OPERANDO AHORA", "NOW OPERATING")}</span>
                <div>
                  <span style={{ display: "block", fontWeight: "800", fontSize: "clamp(48px, 5vw, 68px)", letterSpacing: "-0.05em", lineHeight: "1" }}>
                    Miami
                  </span>
                  <span style={{ color: "var(--soft)" }}>Florida</span>
                </div>
                <div className="cstat">
                  <div className="glass">
                    <b>850+</b>
                    <span>{t("Conductores", "Drivers")}</span>
                  </div>
                  <div className="glass">
                    <b>12K+</b>
                    <span>{t("Pasajeros", "Passengers")}</span>
                  </div>
                  <div className="glass">
                    <b>4.9</b>
                    <span>{t("Calificación", "Rating")}</span>
                  </div>
                  <div className="glass">
                    <b>3 min</b>
                    <span>{t("ETA promedio", "Avg ETA")}</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="card" data-rv="" style={{ "--d": "120ms", padding: "24px", display: "flex", flexDirection: "column", gap: "16px" } as React.CSSProperties}>
              <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "10px" }}>
                <span className="ey">{t("Todas las ciudades", "ALL CITIES")}</span>
                <span style={{ display: "flex", gap: "14px", fontSize: "12px", fontWeight: "700", color: "var(--mute)" }}>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                    <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "var(--green)" }} />
                    <span>{t("Ciudad activa", "Active city")}</span>
                  </span>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                    <span style={{ width: "8px", height: "8px", borderRadius: "50%", border: "1.5px solid var(--mute)" }} />
                    <span>{t("Próximamente", "Coming soon")}</span>
                  </span>
                </span>
              </div>
              <ul className="clist">
                <li className="on">
                  {"Miami "}
                  <small>{t("Ciudad activa", "Active city")}</small>
                </li>
                <li>Orlando</li>
                <li>Fort Lauderdale</li>
                <li>Tampa</li>
                <li>Atlanta</li>
                <li>Houston</li>
                <li>Dallas</li>
                <li>Chicago</li>
                <li>New York</li>
                <li>Los Angeles</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
      <section className="sec" id="lista" style={{ scrollMarginTop: "90px" }}>
        <div className="wrap"><ListaEspera /></div>
      </section>
    </main>
  );
}
