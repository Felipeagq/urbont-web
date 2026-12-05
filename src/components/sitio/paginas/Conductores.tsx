"use client";

/* Portada desde la propuesta de diseno (conductores.html). */

import React from "react";
import { useIdioma, useTitulo } from "../idioma";
import Calculadora from "../Calculadora";

export default function Conductores() {
  const { t } = useIdioma();
  useTitulo("Urbont · Conductores", "Urbont · Drivers");
  return (
    <main>
      <section className="phead">
        <div className="wrap phead-in">
          <div className="phead-l">
            <span className="ey enter" style={{ "--d": "150ms" } as React.CSSProperties}>{t("Para Conductores", "For Drivers")}</span>
            <h1 className="h1 enter" style={{ fontSize: "clamp(42px, 5.4vw, 80px)", "--d": "270ms" } as React.CSSProperties}>
              <span>{t("Gana dinero", "Earn money")}</span>
              {" "}
              <span className="g">{t("a tu ritmo", "on your schedule")}</span>
            </h1>
            <p className="lead enter" style={{ "--d": "390ms" } as React.CSSProperties}>{t("Tú decides cuándo y dónde manejar. Sé tu propio jefe, establece tus horarios y genera ingresos con la comisión más competitiva del mercado.", "You decide when and where to drive. Be your own boss, set your own hours and earn income with the most competitive commission on the market.")}</p>
            <ul className="chk pills enter" style={{ "--d": "510ms" } as React.CSSProperties}>
              <li>{t("Comisiones justas y transparentes", "Fair and transparent commissions")}</li>
              <li>{t("Pagos semanales garantizados", "Guaranteed weekly payouts")}</li>
              <li>{t("Soporte técnico 24/7", "24/7 technical support")}</li>
              <li>{t("Bonos por alta demanda", "High-demand bonuses")}</li>
              <li>{t("Sin mínimo de horas por semana", "No minimum weekly hours")}</li>
              <li>{t("Seguro de accidentes incluido", "Accident insurance included")}</li>
            </ul>
            <div className="cta-row enter" style={{ display: "flex", flexWrap: "wrap", gap: "10px", "--d": "630ms" } as React.CSSProperties}>
              <a className="btn btn-gold" href="/conductor"><span>{t("Regístrate para conducir", "Sign up to drive")}</span></a>
              <a className="btn btn-line" href="#calculadora">
                <span>{t("¿Cuánto puedes ganar?", "How much can you earn?")}</span>
              </a>
            </div>
          </div>
          <div className="ph" data-rv="clip" style={{ minHeight: "clamp(380px, 38vw, 540px)" }}>
            <video src="/video/video_intro_outro.mp4" poster="/sitio/banco-de-fotos/11_chofer-volante/urbont_chofer-volante_01_pexels-8425403.jpg" autoPlay muted loop playsInline preload="metadata" aria-label="Conductor Urbont junto a su vehículo" />
            <div className="glass float" style={{ position: "absolute", left: "16px", top: "16px", padding: "16px 18px", display: "flex", flexDirection: "column", gap: "2px" }}>
              <span className="small" style={{ color: "var(--soft)" }}>{t("Ingresos hoy", "Today's earnings")}</span>
              <b style={{ fontSize: "32px", letterSpacing: "-0.04em", lineHeight: "1.1" }}>$1,250</b>
              <span style={{ fontSize: "13px", color: "var(--green)", fontWeight: "700" }}>{t("+18% vs. ayer", "+18% vs. yesterday")}</span>
            </div>
            <div style={{ position: "absolute", left: "16px", right: "16px", bottom: "16px", display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "8px" }}>
              <div className="glass" style={{ padding: "14px 16px" }}>
                <b style={{ display: "block", fontSize: "24px" }}>4.95</b>
                <span className="small" style={{ color: "var(--soft)" }}>{t("Calificación promedio", "Average rating")}</span>
              </div>
              <div className="glass" style={{ padding: "14px 16px" }}>
                <b style={{ display: "block", fontSize: "24px" }}>1,842</b>
                <span className="small" style={{ color: "var(--soft)" }}>{t("Viajes", "Trips")}</span>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="sec" id="calculadora" style={{ scrollMarginTop: "90px" }}>
        <div className="wrap">
          <div className="head" data-rv="">
            <div>
              <span className="ey">{t("Calculadora de ingresos", "Earnings Calculator")}</span>
              <h2 className="h2">
                <span>{t("¿Cuánto puedes", "How much can")}</span>
                {" "}
                <span className="g">{t("ganar?", "you earn?")}</span>
              </h2>
            </div>
            <p className="lead">{t("Ajusta tu disponibilidad y ve el potencial real de ingresos con Urbont frente a la competencia.", "Adjust your availability and see your real earning potential with Urbont vs the competition.")}</p>
          </div>
          <Calculadora />
        </div>
      </section>
      <section className="sec sec-t">
        <div className="wrap">
          <div className="head" data-rv="">
            <div>
              <span className="ey">{t("Únete al equipo", "Join our team")}</span>
              <h2 className="h2">
                <span>{t("¿Cuál rol", "Which role")}</span>
                {" "}
                <span className="g">{t("es para ti?", "fits you?")}</span>
              </h2>
            </div>
            <p className="lead">{t("Dos formas de trabajar con Urbont. Ambos son roles independientes con horarios flexibles y potencial de ingresos real.", "Two ways to work with Urbont. Both are independent roles with flexible schedules and real earning potential.")}</p>
          </div>
          <div className="roles">
            <article className="card" data-rv="">
              <span className="ey">{t("Para ganar en la carretera", "To earn on the road")}</span>
              <h3 className="h2">{t("Conductor", "Driver")}</h3>
              <p className="small" style={{ fontSize: "15px" }}>{t("Maneja con tu propio vehículo y gana a tu ritmo llevando pasajeros a su destino.", "Drive with your own vehicle and earn at your pace taking passengers to their destination.")}</p>
              <ul className="chk">
                <li>{t("Solo 15% de comisión — la más baja del mercado", "Only 15% commission — lowest in the market")}</li>
                <li>{t("Gana por viaje más bonos en horas pico", "Earn per trip plus peak-hour bonuses")}</li>
                <li>{t("Horario 100% flexible, sin mínimos", "100% flexible schedule, no minimums")}</li>
                <li>{t("Seguro de accidente incluido en cada viaje", "Accident insurance included on every trip")}</li>
              </ul>
              <a className="btn btn-white" href="/conductor" style={{ marginTop: "auto", alignSelf: "flex-start" }}>
                <span>{t("Conviértete en conductor", "Become a driver")}</span>
              </a>
            </article>
            <span className="vs">vs</span>
            <article data-rv="" style={{ "--d": "120ms", background: "var(--gold)", color: "#0A0F14" } as React.CSSProperties}>
              <span className="ey" style={{ color: "#3A2E14" }}>{t("Para conectar personas", "To connect people")}</span>
              <h3 className="h2">Valet Front Desk</h3>
              <p className="small" style={{ fontSize: "15px", color: "#2A2110" }}>{t("Trabaja en establecimientos premium y consigue conductores Urbont para los huéspedes al instante — eres el enlace humano.", "Work at premium venues and get Urbont drivers for guests instantly — you're the human link.")}</p>
              <ul className="chk dark">
                <li>{t("Turnos estables en hoteles, restaurantes y eventos", "Stable shifts at hotels, restaurants & events")}</li>
                <li>{t("Capacitación completa incluida por Urbont", "Full training provided by Urbont")}</li>
                <li>{t("Bono de bienvenida de hasta $300", "Welcome bonus of up to $300")}</li>
                <li>{t("Crecimiento claro dentro de la red Urbont", "Clear growth path within the Urbont network")}</li>
              </ul>
              <a className="btn btn-dark" href="/valet" style={{ marginTop: "auto", alignSelf: "flex-start" }}>
                <span>{t("Quiero ser agente Valet", "Become a Valet agent")}</span>
              </a>
            </article>
          </div>
        </div>
      </section>
    </main>
  );
}
