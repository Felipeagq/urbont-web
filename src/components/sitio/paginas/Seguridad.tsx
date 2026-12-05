"use client";

/* Portada desde la propuesta de diseno (seguridad.html). */

import React from "react";
import { useIdioma, useTitulo } from "../idioma";
import { BloqueDescarga } from "../Bloques";

export default function Seguridad() {
  const { t } = useIdioma();
  useTitulo("Urbont · Seguridad", "Urbont · Safety");
  return (
    <main>
      <section className="phead">
        <div className="wrap phead-in">
          <div className="phead-l">
            <span className="ey enter" style={{ "--d": "150ms" } as React.CSSProperties}>{t("Seguridad", "Safety")}</span>
            <h1 className="h1 enter" style={{ fontSize: "clamp(42px, 4.6vw, 70px)", "--d": "270ms" } as React.CSSProperties}>
              <span>{t("Comprometidos con", "Committed to")}</span>
              {" "}
              <span className="g">{t("tu seguridad", "your safety")}</span>
            </h1>
            <p className="lead enter" style={{ "--d": "390ms" } as React.CSSProperties}>{t("En Urbont, la seguridad no es una característica — es nuestra promesa. Cada herramienta está diseñada para que viajar sea una experiencia de completa tranquilidad.", "At Urbont, safety is not a feature — it's our promise. Every tool is designed to make traveling a completely worry-free experience.")}</p>
            <div className="grid g2 enter" style={{ gap: "10px", "--d": "510ms" } as React.CSSProperties}>
              <div className="card" style={{ padding: "18px", display: "flex", gap: "12px", alignItems: "center", borderRadius: "18px" }}>
                <span className="ico" style={{ width: "40px", height: "40px", borderRadius: "12px" }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                    <path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3z" />
                    <path d="M9 12l2 2 4-4" />
                  </svg>
                </span>
                <b style={{ fontSize: "15px", lineHeight: "1.3" }}>{t("Conductores verificados presencialmente", "Drivers verified in person")}</b>
              </div>
              <div className="card" style={{ padding: "18px", display: "flex", gap: "12px", alignItems: "center", borderRadius: "18px" }}>
                <span className="ico" style={{ width: "40px", height: "40px", borderRadius: "12px" }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                    <path d="M4 14v-2a8 8 0 0 1 16 0v2" />
                    <rect x="3" y="14" width="4" height="6" rx="1.5" />
                    <rect x="17" y="14" width="4" height="6" rx="1.5" />
                  </svg>
                </span>
                <b style={{ fontSize: "15px", lineHeight: "1.3" }}>{t("Soporte dedicado las 24 horas del día", "Dedicated support 24 hours a day")}</b>
              </div>
              <div className="card" style={{ padding: "18px", display: "flex", gap: "12px", alignItems: "center", borderRadius: "18px" }}>
                <span className="ico" style={{ width: "40px", height: "40px", borderRadius: "12px" }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 7v6M12 16.5v.5" />
                  </svg>
                </span>
                <b style={{ fontSize: "15px", lineHeight: "1.3" }}>{t("Botón de emergencia integrado en la app", "Emergency button integrated in the app")}</b>
              </div>
              <div className="card" style={{ padding: "18px", display: "flex", gap: "12px", alignItems: "center", borderRadius: "18px" }}>
                <span className="ico" style={{ width: "40px", height: "40px", borderRadius: "12px" }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                    <path d="M12 21s-7-6.1-7-11a7 7 0 0 1 14 0c0 4.9-7 11-7 11z" />
                    <circle cx="12" cy="10" r="2.5" />
                  </svg>
                </span>
                <b style={{ fontSize: "15px", lineHeight: "1.3" }}>{t("Contactos de confianza y seguimiento en vivo", "Trusted contacts and live tracking")}</b>
              </div>
            </div>
          </div>
          <div style={{ display: "flex", justifyContent: "center" }}>
            <div className="card on-dark" data-rv="" style={{ width: "100%", maxWidth: "440px", borderRadius: "30px", padding: "14px", display: "flex", flexDirection: "column", gap: "16px", background: "linear-gradient(180deg, #11304A, #0B1E2E)", boxShadow: "0 60px 120px -50px rgba(0,0,0,0.9)" }}>
              <div className="map" aria-hidden="true">
                <svg viewBox="0 0 320 200">
                  <rect width="320" height="200" fill="#0D2236" />
                  <g fill="#12304A">
                    <rect x="0" y="0" width="52" height="34" rx="4" />
                    <rect x="68" y="0" width="74" height="34" rx="4" />
                    <rect x="158" y="0" width="74" height="34" rx="4" />
                    <rect x="248" y="0" width="72" height="34" rx="4" />
                    <rect x="0" y="54" width="52" height="40" rx="4" />
                    <rect x="68" y="54" width="74" height="40" rx="4" />
                    <rect x="158" y="54" width="74" height="40" rx="4" />
                    <rect x="248" y="54" width="72" height="40" rx="4" />
                    <rect x="0" y="114" width="52" height="40" rx="4" />
                    <rect x="68" y="114" width="74" height="40" rx="4" />
                    <rect x="158" y="114" width="74" height="40" rx="4" />
                    <rect x="248" y="114" width="72" height="40" rx="4" />
                    <rect x="0" y="174" width="52" height="26" rx="4" />
                    <rect x="68" y="174" width="74" height="26" rx="4" />
                    <rect x="158" y="174" width="74" height="26" rx="4" />
                    <rect x="248" y="174" width="72" height="26" rx="4" />
                  </g>
                  <rect x="164" y="120" width="62" height="28" rx="4" fill="#133B34" />
                  <path d="M0 44H320M0 104H320M0 164H320M60 0V200M150 0V200M240 0V200" stroke="#1E4566" strokeWidth="1" strokeDasharray="4 5" fill="none" />
                  <path d="M60 164 V116 Q60 104 72 104 H228 Q240 104 240 92 V56 Q240 44 252 44 H292" stroke="#D2AE6A" strokeOpacity="0.22" strokeWidth="12" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                  <path className="route" d="M60 164 V116 Q60 104 72 104 H228 Q240 104 240 92 V56 Q240 44 252 44 H292" stroke="#D2AE6A" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                  <circle cx="60" cy="164" r="7" fill="#FFFFFF" stroke="#0D2236" strokeWidth="3" />
                  <circle cx="150" cy="104" r="16" fill="#5BD69A" fillOpacity="0.18" />
                  <circle cx="150" cy="104" r="8" fill="#5BD69A" stroke="#0D2236" strokeWidth="3" />
                  <path d="M292 18 c-7 0 -12 5 -12 11 c0 8 12 19 12 19 s12 -11 12 -19 c0 -6 -5 -11 -12 -11z" fill="#D2AE6A" />
                  <circle cx="292" cy="29" r="4" fill="#0D2236" />
                </svg>
              </div>
              <div style={{ padding: "0 10px 10px", display: "flex", flexDirection: "column", gap: "16px" }}>
                <span style={{ display: "inline-flex", alignItems: "center", gap: "8px", fontSize: "13px", fontWeight: "700", color: "var(--green)" }}>
                  <span className="dot" />
                  <span>{t("En camino", "On the way")}</span>
                </span>
                <span style={{ fontWeight: "800", fontSize: "36px", letterSpacing: "-0.04em", lineHeight: "1" }}>{t("Llega en 3 min", "Arrives in 3 min")}</span>
                <div style={{ display: "flex", alignItems: "center", gap: "14px", padding: "14px", borderRadius: "18px", background: "rgba(255,255,255,0.05)" }}>
                  <span style={{ width: "48px", height: "48px", borderRadius: "50%", background: "var(--gold)", color: "#0A0F14", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "800", flex: "none" }}>
                    CM
                  </span>
                  <span style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                    <b>Carlos M.</b>
                    <span className="small">4.9 • Toyota Corolla Blanco</span>
                  </span>
                </div>
                <div className="grid g2" style={{ gap: "8px" }}>
                  <button type="button" className="btn btn-line" style={{ height: "48px" }}>{t("Contactar", "Contact")}</button>
                  <button type="button" className="btn" style={{ height: "48px", background: "#D1343A", color: "#FFFFFF" }}>{t("Emergencia", "Emergency")}</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="sec">
        <div className="wrap">
          <div className="head" data-rv="">
            <div>
              <span className="ey">{t("Tecnología de punta", "Cutting-edge Technology")}</span>
              <h2 className="h2">
                <span>{t("Construido para el futuro", "Built for the future")}</span>
                {" "}
                <span className="g">{t("de la movilidad", "of mobility")}</span>
              </h2>
            </div>
            <p className="lead">{t("Detrás de cada viaje hay tecnología de última generación que garantiza velocidad, seguridad y transparencia en cada kilómetro.", "Behind every ride is next-generation technology that guarantees speed, safety and transparency on every kilometer.")}</p>
          </div>
          <div className="grid g3" data-stagger="">
            <div className="card feat tilt" data-rv="" style={{ "--d": "0ms" } as React.CSSProperties}>
              <span className="ico">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <rect x="6" y="6" width="12" height="12" rx="2" />
                  <path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4" />
                </svg>
              </span>
              <h3 className="h3">{t("IA de emparejamiento", "AI Matching")}</h3>
              <p>{t("Algoritmo que conecta al pasajero con el conductor más cercano y mejor calificado en milisegundos.", "Algorithm that connects passengers with the nearest, highest-rated driver in milliseconds.")}</p>
            </div>
            <div className="card feat tilt" data-rv="" style={{ "--d": "90ms" } as React.CSSProperties}>
              <span className="ico">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <path d="M12 21s-7-6.1-7-11a7 7 0 0 1 14 0c0 4.9-7 11-7 11z" />
                  <circle cx="12" cy="10" r="2.5" />
                </svg>
              </span>
              <h3 className="h3">{t("GPS en tiempo real", "Real-time GPS")}</h3>
              <p>{t("Seguimiento de posición actualizado cada segundo durante todo el trayecto, compartible con contactos.", "Position tracking updated every second throughout the trip, shareable with contacts.")}</p>
            </div>
            <div className="card feat tilt" data-rv="" style={{ "--d": "180ms" } as React.CSSProperties}>
              <span className="ico">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <rect x="4" y="10" width="16" height="11" rx="2" />
                  <path d="M8 10V7a4 4 0 0 1 8 0v3" />
                </svg>
              </span>
              <h3 className="h3">{t("Pagos cifrados", "Encrypted Payments")}</h3>
              <p>{t("Cifrado end-to-end en todas las transacciones. Compatible con tarjeta, Apple Pay y Google Pay.", "End-to-end encryption on all transactions. Compatible with card, Apple Pay and Google Pay.")}</p>
            </div>
            <div className="card feat tilt" data-rv="" style={{ "--d": "270ms" } as React.CSSProperties}>
              <span className="ico">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <path d="M3 17l6-6 4 4 8-8" />
                  <path d="M15 7h6v6" />
                </svg>
              </span>
              <h3 className="h3">{t("Precio dinámico justo", "Fair Dynamic Pricing")}</h3>
              <p>{t("Algoritmo de precios transparente que recompensa conductores en pico sin abusar del pasajero.", "Transparent pricing algorithm that rewards drivers at peak hours without overcharging passengers.")}</p>
            </div>
            <div className="card feat tilt" data-rv="" style={{ "--d": "0ms" } as React.CSSProperties}>
              <span className="ico">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3z" />
                </svg>
              </span>
              <h3 className="h3">{t("Score de confianza", "Trust Score")}</h3>
              <p>{t("Sistema de reputación bidireccional que garantiza estándares de calidad consistentes para todos.", "Two-way reputation system that guarantees consistent quality standards for everyone.")}</p>
            </div>
            <div className="card feat tilt" data-rv="" style={{ "--d": "90ms" } as React.CSSProperties}>
              <span className="ico">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <path d="M5 19c0-8 5-14 15-15-1 10-7 15-15 15z" />
                  <path d="M5 19l7-7" />
                </svg>
              </span>
              <h3 className="h3">{t("Compensación de carbono", "Carbon Offset")}</h3>
              <p>{t("Calculamos y compensamos la huella de carbono de cada viaje. Movilidad con responsabilidad ambiental.", "We calculate and offset the carbon footprint of every trip. Mobility with environmental responsibility.")}</p>
            </div>
          </div>
        </div>
      </section>
      <section className="sec sec-t"><div className="wrap"><BloqueDescarga /></div></section>
    </main>
  );
}
