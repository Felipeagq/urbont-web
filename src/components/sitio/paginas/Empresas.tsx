"use client";

/* Portada desde la propuesta de diseno (empresas.html). */

import React from "react";
import { useIdioma, useTitulo } from "../idioma";
import { BloqueDescarga } from "../Bloques";

export default function Empresas() {
  const { t } = useIdioma();
  useTitulo("Urbont · Empresas", "Urbont · Business");
  return (
    <main>
      <section className="phead">
        <div className="wrap phead-in">
          <div className="phead-l">
            <span className="ey enter" style={{ "--d": "150ms" } as React.CSSProperties}>{t("Para negocios", "For business")}</span>
            <h1 className="h1 enter" style={{ fontSize: "clamp(42px, 5.4vw, 80px)", "--d": "270ms" } as React.CSSProperties}>
              <span>{t("Soluciones de movilidad", "Mobility solutions")}</span>
              {" "}
              <span className="g">{t("para tu empresa", "for your company")}</span>
            </h1>
            <p className="lead enter" style={{ "--d": "390ms" } as React.CSSProperties}>{t("Ya sea que necesites trasladar ejecutivos, gestionar flotas o contratar servicio de valet para tu establecimiento, Urbont tiene una solución diseñada a tu medida.", "Whether you need to transport executives, manage fleets or hire valet service for your establishment, Urbont has a solution tailored for you.")}</p>
            <div className="cta-row enter" style={{ display: "flex", flexWrap: "wrap", gap: "10px", "--d": "510ms" } as React.CSSProperties}>
              <a className="btn btn-gold" href="/registro?rol=biz">
                <span>{t("Solicitar Urbont Valet", "Request Urbont Valet")}</span>
              </a>
              <a className="btn btn-line" href="/registro?rol=biz">Urbont Business</a>
            </div>
          </div>
          <div className="ph" data-rv="clip">
            <img src="/sitio/banco-de-fotos/01_llegada-chofer-puerta/urbont_llegada-chofer-puerta_03_pexels-8425057.jpg" alt="" />
          </div>
        </div>
      </section>
      <section className="sec">
        <div className="wrap">
          <div className="head" data-rv=""><div><span className="ey">Urbont Business</span></div></div>
          <div className="grid g4" data-stagger="">
            <div className="card feat tilt" data-rv="" style={{ "--d": "0ms" } as React.CSSProperties}>
              <span className="ico">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <path d="M6 3h9l4 4v14H6z" />
                  <path d="M14 3v5h5M9 13h6M9 17h6" />
                </svg>
              </span>
              <h3 className="h3">{t("Facturación centralizada", "Centralized billing")}</h3>
              <p>{t("Una sola factura mensual para todos los viajes de tu empresa. Compatible con cualquier sistema contable.", "A single monthly invoice for all your company's trips. Compatible with any accounting system.")}</p>
            </div>
            <div className="card feat tilt" data-rv="" style={{ "--d": "90ms" } as React.CSSProperties}>
              <span className="ico">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />
                </svg>
              </span>
              <h3 className="h3">{t("Panel de control", "Control dashboard")}</h3>
              <p>{t("Dashboard en tiempo real con reportes de gasto, rutas frecuentes y métricas de uso por empleado o área.", "Real-time dashboard with spending reports, frequent routes and usage metrics per employee or area.")}</p>
            </div>
            <div className="card feat tilt" data-rv="" style={{ "--d": "180ms" } as React.CSSProperties}>
              <span className="ico">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <rect x="3" y="5" width="18" height="16" rx="2" />
                  <path d="M3 10h18M8 3v4M16 3v4" />
                </svg>
              </span>
              <h3 className="h3">{t("Viajes programados", "Scheduled rides")}</h3>
              <p>{t("Agenda traslados con anticipación para ejecutivos, clientes o equipos. Nunca te quedes sin transporte.", "Book transfers in advance for executives, clients or teams. Never be left without transport.")}</p>
            </div>
            <div className="card feat tilt" data-rv="" style={{ "--d": "270ms" } as React.CSSProperties}>
              <span className="ico">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <circle cx="9" cy="8" r="3.5" />
                  <path d="M2.5 20c1-3.5 3.5-5 6.5-5s5.5 1.5 6.5 5M16 4.5a3.5 3.5 0 0 1 0 7M18 15c2 .6 3.2 2.2 3.5 5" />
                </svg>
              </span>
              <h3 className="h3">{t("Conductores dedicados", "Dedicated drivers")}</h3>
              <p>{t("Asignamos un equipo de conductores verificados de alta calificación exclusivamente para tu empresa.", "We assign a team of highly-rated verified drivers exclusively to your company.")}</p>
            </div>
          </div>
        </div>
      </section>
      <section className="sec sec-t" id="valet" style={{ scrollMarginTop: "90px" }}>
        <div className="wrap">
          <div className="card grid split" data-rv="" style={{ gridTemplateColumns: "minmax(0, 0.9fr) minmax(0, 1.1fr)", gap: "0", overflow: "hidden", borderRadius: "32px" }}>
            <div className="ph" style={{ borderRadius: "0", minHeight: "360px" }}>
              <img src="/sitio/banco-de-fotos/02_valet-hotel/urbont_valet-hotel_03_pexels-20680710.jpg" alt="" />
            </div>
            <div style={{ padding: "clamp(26px, 4vw, 52px)", display: "flex", flexDirection: "column", gap: "18px" }}>
              <span className="ey">Urbont Valet Front Desk</span>
              <h2 className="h2" style={{ fontSize: "clamp(30px, 3.2vw, 46px)" }}>
                <span>{t("El rol que conecta pasajeros", "The role that connects passengers")}</span>
                {" "}
                <span className="g">{t("con conductores al instante", "with drivers on the spot")}</span>
              </h2>
              <p className="lead">{t("Como agente Valet Front Desk trabajas en hoteles, restaurantes y eventos. Tu función es conseguir conductores Urbont para los huéspedes de forma inmediata — eres el enlace humano entre el pasajero y el viaje.", "As a Valet Front Desk agent you work at hotels, restaurants and events. Your job is to get Urbont drivers for guests immediately — you are the human link between the passenger and the ride.")}</p>
              <div className="chips">
                <span className="chip">{t("Hoteles", "Hotels")}</span>
                <span className="chip">{t("Restaurantes", "Restaurants")}</span>
                <span className="chip">{t("Centros de eventos", "Event centers")}</span>
                <span className="chip">{t("Edificios corporativos", "Corporate buildings")}</span>
              </div>
              <a className="btn btn-gold" href="/valet" style={{ alignSelf: "flex-start" }}>
                <span>{t("Quiero ser agente Valet", "Become a Valet agent")}</span>
              </a>
            </div>
          </div>
        </div>
      </section>
      <section className="sec sec-t"><div className="wrap"><BloqueDescarga /></div></section>
    </main>
  );
}
