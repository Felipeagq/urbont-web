"use client";

import React, { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { APP_VERSION } from "@/version";
import { IconoApp, Logo } from "./Bloques";
import { useIdioma } from "./idioma";
import { useEfectos } from "./efectos";

/* Los enlaces son <a> normales a proposito: cada pagina de la landing carga entera. */
const ENLACES: Array<[ruta: string, es: string, en: string]> = [
  ["/", "Inicio", "Home"],
  ["/pasajeros", "Pasajeros", "Passengers"],
  ["/conductores", "Conductores", "Drivers"],
  ["/empresas", "Empresas", "Business"],
  ["/seguridad", "Seguridad", "Safety"],
  ["/ciudades", "Ciudades", "Cities"],
  ["/academy", "Academy", "Academy"],
];

function Cabecera({ ruta }: { ruta: string }) {
  const { idioma, t, setIdioma } = useIdioma();
  const [abierto, setAbierto] = useState(false);
  const [solido, setSolido] = useState(false);

  useEffect(() => {
    const alDesplazar = () => setSolido(window.scrollY > 24);
    alDesplazar();
    window.addEventListener("scroll", alDesplazar, { passive: true });
    return () => window.removeEventListener("scroll", alDesplazar);
  }, []);

  const cambiarTema = () => {
    const html = document.documentElement;
    const oscuro = html.getAttribute("data-theme") !== "dark";
    if (oscuro) html.setAttribute("data-theme", "dark");
    else html.removeAttribute("data-theme");
    try { localStorage.setItem("urbont-theme", oscuro ? "dark" : "light"); } catch {}
  };

  const enlaces = ENLACES.map(([destino, es, en]) => (
    <a key={destino} href={destino} className={ruta === destino ? "cur" : undefined} aria-current={ruta === destino ? "page" : undefined}>
      {t(es, en)}
    </a>
  ));

  return (
    <header className={`nav${solido ? " solid" : ""}${abierto ? " open" : ""}`}>
      <div className="nav-in">
        <div className="nav-bar">
          <a className="nav-logo" href="/" aria-label="Urbont"><Logo /></a>
          <nav className="nav-links" aria-label={t("Principal", "Main")}>{enlaces}</nav>
          <div className="nav-r">
            <button className="theme" type="button" onClick={cambiarTema} aria-label={t("Modo claro / oscuro", "Light / dark mode")} title={t("Modo claro / oscuro", "Light / dark mode")}>
              <svg className="i-moon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z" />
              </svg>
              <svg className="i-sun" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
              </svg>
            </button>
            <div className="lang" role="group" aria-label="Idioma / Language">
              {(["es", "en"] as const).map((codigo) => (
                <button key={codigo} type="button" lang={codigo} aria-pressed={idioma === codigo} onClick={() => setIdioma(codigo)}>
                  {codigo.toUpperCase()}
                </button>
              ))}
            </div>
            <a className="nav-login" href="/login">{t("Iniciar sesión", "Log in")}</a>
            <a className="btn btn-gold btn-sm btn-reg" href="/registro">{t("Regístrate", "Sign up")}</a>
            <button className="burger" type="button" aria-expanded={abierto} aria-label={t("Menú", "Menu")} onClick={() => setAbierto(!abierto)}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            </button>
          </div>
        </div>
        <div className="sheet" hidden={!abierto}>
          {enlaces}
          <a href="/ayuda" className={ruta === "/ayuda" ? "cur" : undefined}>{t("Centro de ayuda", "Help center")}</a>
          <a href="/login">{t("Iniciar sesión", "Log in")}</a>
          <a className="sheet-app" href="/#descarga" onClick={() => setAbierto(false)}>
            <IconoApp lado={44} />
            <span>
              <b>{t("Descarga la app", "Download the app")}</b>
              <small>{t("iOS y Android · Gratis", "iOS and Android · Free")}</small>
            </span>
          </a>
          <a className="btn btn-gold" href="/registro">{t("Regístrate", "Sign up")}</a>
        </div>
      </div>
    </header>
  );
}

function Pie() {
  const { t } = useIdioma();
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="foot-g">
          <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
            <span className="foot-logo"><Logo /></span>
            <p className="small" style={{ maxWidth: "36ch" }}>
              {t(
                "La plataforma de movilidad que conecta personas y ciudades, creando oportunidades y experiencias seguras en cada viaje.",
                "The mobility platform connecting people and cities, creating opportunities and safe experiences on every ride.",
              )}
            </p>
            <span style={{ display: "flex", flexDirection: "column", gap: "4px", fontSize: "14px" }}>
              <a href="mailto:contact@urbont.com">contact@urbont.com</a>
              <a href="tel:+18666407712">+1 (866) 640-7712</a>
              <a href="https://wa.me/15616632691" target="_blank" rel="noopener">WhatsApp +1 (561) 663-2691</a>
            </span>
            <a className="foot-app" href="/#descarga">
              <IconoApp lado={48} />
              <span>
                <b>{t("Descarga la app Urbont", "Download the Urbont app")}</b>
                <small>App Store · Google Play</small>
              </span>
            </a>
          </div>
          <nav aria-label={t("Compañía", "Company")}>
            <span>{t("Compañía", "Company")}</span>
            <a href="#">{t("Sobre nosotros", "About us")}</a>
            <a href="#">{t("Empleo", "Careers")}</a>
            <a href="#">{t("Prensa", "Press")}</a>
            <a href="#">{t("Inversores", "Investors")}</a>
          </nav>
          <nav aria-label={t("Servicios", "Services")}>
            <span>{t("Servicios", "Services")}</span>
            <a href="/pasajeros">{t("Viajar", "Ride")}</a>
            <a href="/conductores">{t("Conducir", "Drive")}</a>
            <a href="/empresas">{t("Urbont para Empresas", "Urbont for Business")}</a>
            <a href="/ciudades">{t("Ciudades", "Cities")}</a>
          </nav>
          <nav aria-label={t("Soporte", "Support")}>
            <span>{t("Soporte", "Support")}</span>
            <a href="/ayuda">{t("Centro de ayuda", "Help center")}</a>
            <a href="/academy">Academy</a>
            <a href="/seguridad">{t("Seguridad", "Safety")}</a>
            <a href="/terms">{t("Términos de servicio", "Terms of service")}</a>
            <a href="/privacy">{t("Privacidad", "Privacy")}</a>
            <a href="/delete-account">{t("Eliminar cuenta", "Delete account")}</a>
          </nav>
        </div>
        <div className="legal">
          <span>
            © 2026 Urbont Technologies Inc. {t("Todos los derechos reservados.", "All rights reserved.")}·v{APP_VERSION}
          </span>
          <nav aria-label="Legal">
            <a href="/privacy">{t("Privacidad", "Privacy")}</a>
            <a href="/terms">{t("Términos", "Terms")}</a>
            <a href="/privacy">Cookies</a>
            <a href="/pqrs">PQRS</a>
          </nav>
        </div>
      </div>
    </footer>
  );
}

export default function Marco({ children }: { children: React.ReactNode }) {
  const ruta = usePathname();
  const raiz = useRef<HTMLDivElement>(null);
  useEfectos(raiz, ruta);

  return (
    <div className="ub" ref={raiz}>
      <Cabecera ruta={ruta} />
      {children}
      <Pie />
      <div className="progress" />
    </div>
  );
}
