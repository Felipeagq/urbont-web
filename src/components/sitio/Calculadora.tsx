"use client";

import React, { useState } from "react";
import { useIdioma } from "./idioma";

/* Supuestos de la propuesta: 25 viajes de $32 al dia; Urbont 15 %, competencia 25 %. */
const VIAJES_POR_DIA = 25;
const TARIFA = 32;

const dinero = (v: number) => `$${Math.round(v).toLocaleString("en-US")}`;

export default function Calculadora() {
  const { t } = useIdioma();
  const [dias, setDias] = useState(6);

  const bruto = dias * VIAJES_POR_DIA * TARIFA;
  const semana = Math.round(bruto * 0.85);
  const mes = Math.round((semana * 52) / 12);
  const competencia = Math.round(bruto * 0.75);
  const diferencia = semana - competencia;

  return (
    <div className="card calc" data-rv="">
      <div>
        <div className="range">
          <div className="top">
            <label htmlFor="c-d">{t("Días por semana", "Days per week")}</label>
            <output id="c-do">{dias} {dias === 1 ? t("día", "day") : t("días", "days")}</output>
          </div>
          <input id="c-d" type="range" min="1" max="7" step="1" value={dias} onChange={(e) => setDias(Number(e.target.value))} />
          <div className="lim"><span>1</span><span>7</span></div>
        </div>
        <span className="ey">{t("Supuestos del cálculo", "Calculation assumptions")}</span>
        <div className="assum">
          <div><span>{t("Tarifa promedio por viaje", "Avg fare per trip")}</span><b>${TARIFA}</b></div>
          <div><span>{t("Viajes por día", "Trips per day")}</span><b>{VIAJES_POR_DIA}</b></div>
          <div><span>{t("Comisión Urbont", "Urbont commission")}</span><b className="g">15%</b></div>
          <div><span>{t("Comisión competencia", "Competitor commission")}</span><b>25%</b></div>
        </div>
      </div>
      <div className="calc-r">
        <img src="/sitio/1_Logo-completo/URBONT_logo-completo_blanco.png" alt="Urbont" style={{ height: "15px", width: "auto", alignSelf: "flex-start" }} />
        <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
          <span className="small" style={{ color: "var(--soft)" }}>{t("Ganancia semanal estimada", "Estimated weekly earnings")}</span>
          <b id="c-week" style={{ fontSize: "clamp(52px, 5.6vw, 80px)", letterSpacing: "-0.05em", lineHeight: 1, color: "var(--gold)" }}>{dinero(semana)}</b>
          <span className="small" style={{ color: "var(--soft)" }}>
            <span>{t("aprox.", "approx.")}</span> <span id="c-month">{dinero(mes)}</span>{" "}
            <span>{t("/ mes · comisión del 15%", "/ month · commission 15%")}</span>
          </span>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "8px" }}>
          <div className="kpi">
            <span className="small" style={{ fontSize: "12px" }}>{t("Otras plataformas (25%) / semana", "Other platforms (25%) / week")}</span>
            <b id="c-comp" style={{ fontSize: "22px" }}>{dinero(competencia)}</b>
          </div>
          <div className="kpi" style={{ background: "rgba(91,214,154,0.1)", borderColor: "rgba(91,214,154,0.35)" }}>
            <span className="small" style={{ fontSize: "12px" }}>{t("Diferencia semanal", "Weekly difference")}</span>
            <b id="c-diff" style={{ fontSize: "22px", color: "var(--green)" }}>+{dinero(diferencia)}</b>
          </div>
        </div>
        <p id="c-note" className="small" style={{ color: "var(--soft)" }}>
          {t(
            `Con Urbont ganas ${dinero(diferencia)} más por semana — ${dinero(diferencia * 52)} más al año`,
            `With Urbont you earn ${dinero(diferencia)} more per week — ${dinero(diferencia * 52)} more per year`,
          )}
        </p>
        <a className="btn btn-gold" href="/conductor" style={{ alignSelf: "flex-start" }}>
          <span>{t("Empieza a ganar con Urbont", "Start earning with Urbont")}</span>
        </a>
      </div>
    </div>
  );
}
