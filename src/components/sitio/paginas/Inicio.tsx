"use client";

/* Portada desde la propuesta de diseno (index.html). */

import React from "react";
import { useIdioma, useTitulo } from "../idioma";
import { BloqueDescarga, Tiendas } from "../Bloques";
import Flota from "../Flota";

export default function Inicio() {
  const { t } = useIdioma();
  useTitulo("Urbont · La nueva forma de moverte", "Urbont · The new way to move");
  return (
    <main>
      {/* HERO */}
      <section className="hero">
        <img src="/sitio/banco-de-fotos/17_miami-playa/urbont_miami-playa_01_pexels-4366058.jpg" alt="" style={{ objectPosition: "62% 62%" }} />
        <video className="hero-video" src="/sitio/banco-de-fotos/19_video-home/urbont_video-home-v3.mp4" poster="/sitio/banco-de-fotos/19_video-home/urbont_video-home-v3_portada.jpg" autoPlay muted loop playsInline preload="auto" aria-hidden="true" />
        <div className="wrap hero-in">
          <div className="hero-l">
            <span className="badge enter" style={{ "--d": "100ms" } as React.CSSProperties}>
              <span className="dot" />
              <span>{t("La nueva forma de moverte", "The new way to move")}</span>
            </span>
            <h1 className="h1 enter" style={{ "--d": "220ms", maxWidth: "11ch" } as React.CSSProperties}>
              <span>{t("Llega a donde", "Get where")}</span>
              {" "}
              <span className="g">{t("necesitas ir.", "you need to go.")}</span>
            </h1>
            <p className="lead enter" style={{ "--d": "420ms", color: "var(--soft)", maxWidth: "46ch" } as React.CSSProperties}>{t("Viajes seguros, rápidos y a precios justos. Conectamos a pasajeros con los mejores conductores de tu ciudad.", "Safe, fast rides at fair prices. We connect passengers with the best drivers in your city.")}</p>
            <div className="cta-row enter" style={{ "--d": "560ms", display: "flex", flexWrap: "wrap", gap: "10px" } as React.CSSProperties}>
              <a className="btn btn-line" href="/conductor" style={{ backdropFilter: "blur(12px)" }}>
                <span>{t("Conductor y valet partner", "Driver and valet partner")}</span>
              </a>
            </div>
            <div className="enter" style={{ "--d": "680ms" } as React.CSSProperties}><Tiendas variante="glass" conIcono /></div>
          </div>
          <div className="hero-r">
            <div className="glass mini enter float" style={{ "--d": "800ms" } as React.CSSProperties}>
              <span className="ico" style={{ background: "rgba(91,214,154,0.14)", color: "var(--green)" }}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
                  <path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3z" />
                  <path d="M9 12l2 2 4-4" />
                </svg>
              </span>
              <span style={{ display: "flex", flexDirection: "column" }}>
                <b>{t("Viaje Seguro", "Safe Ride")}</b>
                <span className="small" style={{ color: "var(--soft)" }}>{t("Conductor verificado", "Verified driver")}</span>
              </span>
            </div>
            <div className="glass mini enter" style={{ "--d": "920ms" } as React.CSSProperties}>
              <span className="ico">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
                  <circle cx="12" cy="13" r="8" />
                  <path d="M12 9v4l2.5 2.5M9 2h6" />
                </svg>
              </span>
              <span style={{ display: "flex", flexDirection: "column" }}>
                <span className="small" style={{ color: "var(--soft)" }}>{t("ETA promedio", "Avg ETA")}</span>
                <b style={{ fontSize: "22px", letterSpacing: "-0.02em" }}>3 min</b>
              </span>
            </div>
            <div className="glass mini enter" style={{ "--d": "1040ms", justifyContent: "space-between" } as React.CSSProperties}>
              <div className="stats" style={{ gap: "18px", width: "100%", justifyContent: "space-between" }}>
                <div>
                  <b style={{ fontSize: "22px" }}>10k+</b>
                  <span>{t("Reseñas", "Reviews")}</span>
                </div>
                <div>
                  <b style={{ fontSize: "22px" }}>4.9</b>
                  <span>{t("Calificación", "Rating")}</span>
                </div>
                <div>
                  <b style={{ fontSize: "22px" }}>99%</b>
                  <span>{t("Satisfacción", "Satisfaction")}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* AUTOS */}
      <section className="sec" id="flota">
        <div className="wrap">
          <div className="head" data-rv="">
            <div>
              <span className="ey">{t("Elige tu servicio", "Choose your service")}</span>
              <h2 className="h2">
                <span>{t("Una categoría para", "A category for")}</span>
                {" "}
                <span className="g">{t("cada necesidad", "every need")}</span>
              </h2>
            </div>
            <p className="lead">{t("Desde el viaje diario hasta soluciones para tu empresa. Urbont tiene el servicio perfecto para cada momento.", "From daily commutes to enterprise solutions. Urbont has the perfect service for every moment.")}</p>
          </div>
          <Flota />
        </div>
      </section>
      {/* EXPLORA (subpáginas) */}
      <section className="sec sec-t">
        <div className="wrap">
          <div className="grid g4 scroll-x" data-stagger="">
            <a className="pcard tilt" href="/pasajeros" data-rv="" style={{ "--d": "0ms" } as React.CSSProperties}>
              <img src="/sitio/banco-de-fotos/06_interior-asiento/urbont_interior-asiento_03_pexels-12070993.jpg" alt="" />
              <span className="go">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </span>
              <span className="tx">
                <span className="ey">{t("Para Pasajeros", "For Passengers")}</span>
                <h3><span>{t("Diseñado para tu comodidad", "Designed for your comfort")}</span></h3>
              </span>
            </a>
            <a className="pcard tilt" href="/conductores" data-rv="" style={{ "--d": "90ms" } as React.CSSProperties}>
              <img src="/sitio/banco-de-fotos/11_chofer-volante/urbont_chofer-volante_01_pexels-8425403.jpg" alt="" style={{ objectPosition: "50% 35%" }} />
              <span className="go">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </span>
              <span className="tx">
                <span className="ey">{t("Para Conductores", "For Drivers")}</span>
                <h3>{t("Gana dinero a tu ritmo", "Earn money on your schedule")}</h3>
              </span>
            </a>
            <a className="pcard tilt" href="/empresas" data-rv="" style={{ "--d": "180ms" } as React.CSSProperties}>
              <img src="/sitio/banco-de-fotos/01_llegada-chofer-puerta/urbont_llegada-chofer-puerta_03_pexels-8425057.jpg" alt="" />
              <span className="go">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </span>
              <span className="tx">
                <span className="ey">{t("Para negocios", "For business")}</span>
                <h3>{t("Soluciones de movilidad para tu empresa", "Mobility solutions for your company")}</h3>
              </span>
            </a>
            <a className="pcard tilt" href="/seguridad" data-rv="" style={{ "--d": "270ms" } as React.CSSProperties}>
              <img src="/sitio/banco-de-fotos/01_llegada-chofer-puerta/urbont_llegada-chofer-puerta_02_pexels-8425380.jpg" alt="" />
              <span className="go">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </span>
              <span className="tx">
                <span className="ey">{t("Seguridad", "Safety")}</span>
                <h3>{t("Comprometidos con tu seguridad", "Committed to your safety")}</h3>
              </span>
            </a>
          </div>
        </div>
      </section>
      {/* COMO FUNCIONA + DESCARGA */}
      <section className="sec sec-t" id="descarga" style={{ scrollMarginTop: "90px" }}>
        <div className="wrap">
          <div className="grid split" style={{ gridTemplateColumns: "minmax(0, 0.85fr) minmax(0, 1.15fr)", gap: "14px" }}>
            <div className="card" data-rv="" style={{ padding: "clamp(24px, 3vw, 40px)", display: "flex", flexDirection: "column", gap: "22px" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                <span className="ey">{t("Simple y rápido", "Simple and fast")}</span>
                <h2 className="h2" style={{ fontSize: "clamp(30px, 3vw, 44px)" }}>
                  <span>{t("¿Cómo", "How does")}</span>
                  {" "}
                  <span className="g">{t("funciona?", "it work?")}</span>
                </h2>
                <p className="small">{t("Comenzar a usar Urbont es muy sencillo. Solo necesitas tu teléfono y tres pasos.", "Getting started with Urbont is very easy. All you need is your phone and three steps.")}</p>
              </div>
              <ol className="steps">
                <li>
                  <span className="n">1</span>
                  <b>{t("Descarga la app", "Download the app")}</b>
                  <span className="p">{t("Regístrate en minutos, elige tu destino en el mapa interactivo y ve el precio antes de confirmar.", "Sign up in minutes, choose your destination on the interactive map and see the price before confirming.")}</span>
                </li>
                <li>
                  <span className="n" style={{ background: "var(--navy)", color: "#FFFFFF" }}>2</span>
                  <b>{t("Solicita el viaje", "Request your ride")}</b>
                  <span className="p">{t("Un conductor verificado cercano acepta tu solicitud. Sigue su llegada en tiempo real desde la app.", "A nearby verified driver accepts your request. Track their arrival in real time from the app.")}</span>
                </li>
                <li>
                  <span className="n" style={{ background: "#8FB0CC" }}>3</span>
                  <b>{t("Disfruta el trayecto", "Enjoy the trip")}</b>
                  <span className="p">{t("Relájate durante el recorrido y califica tu experiencia al llegar. Tu opinión mejora el servicio.", "Relax during the ride and rate your experience when you arrive. Your feedback improves the service.")}</span>
                </li>
              </ol>
            </div>
            <BloqueDescarga />
          </div>
        </div>
      </section>
    </main>
  );
}
