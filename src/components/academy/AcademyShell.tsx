"use client";

/**
 * El marco de Academy: encabezado (volver, logo, EN/ES) y pie de ayuda.
 *
 * Academy vive fuera del marco del sitio porque también se abre dentro de la app
 * (`?source=app`): ahí solo se muestran «volver», el título y el idioma, y se
 * esconden la descarga y el pie. Todo el CSS cuelga de la clase `.academy` para no
 * tocar el resto de la web.
 */

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { telefonoParaEnlace, type Ajustes } from "@/lib/academy";
import { AcademyProvider, useAcademy } from "./contexto";
import { Icono } from "./texto";
import "./academy.css";

function Encabezado() {
  const { idioma, setIdioma, enlace } = useAcademy();
  const ruta = usePathname() ?? "/academy";
  const partes = ruta.replace(/\/$/, "").split("/").filter(Boolean); // ["academy", "chauffeur", …]
  const atras = partes.length > 1 ? "/" + partes.slice(0, -1).join("/") : null;
  const etiquetaVolver = idioma === "es" ? "Volver" : "Back";

  const icono = <Icono n="left" />;
  return (
    <header className="top">
      <div className="wrap">
        {atras ? (
          <Link className="hback" href={enlace(atras)} aria-label={etiquetaVolver}>{icono}</Link>
        ) : (
          <a className="hback" href="#" aria-label={etiquetaVolver} onClick={(e) => { e.preventDefault(); window.history.back(); }}>{icono}</a>
        )}
        <span className="apptitle">Urbont Academy</span>
        <a className="mark" href="https://urbont.com">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/academy/urbont-wordmark-white.png" alt="URBONT" width={1600} height={246} />
        </a>
        <Link className="home" href={enlace("/academy")}>Academy</Link>
        <div className="lang" role="group" aria-label={idioma === "es" ? "Idioma" : "Language"}>
          <button type="button" aria-pressed={idioma === "en"} aria-label="English" onClick={() => setIdioma("en")}><span>EN</span></button>
          <button type="button" aria-pressed={idioma === "es"} aria-label="Español" onClick={() => setIdioma("es")}><span>ES</span></button>
        </div>
      </div>
    </header>
  );
}

function Pie() {
  const { idioma, ajustes } = useAcademy();
  const es = idioma === "es";
  const { email, phone, appStoreUrl, playStoreUrl } = ajustes.help;
  return (
    <footer className="close" id="help">
      <div className="wrap">
        <h2>{es ? "¿Necesitas ayuda?" : "Need help?"}</h2>
        <div className="help">
          <div>
            <a className="btn btn-gold" href={`mailto:${email}`}><Icono n="mail" /><span>{es ? "Escribir a soporte" : "Email support"}</span></a>
            <p><a href={`mailto:${email}`}>{email}</a></p>
          </div>
          <div>
            <a className="btn btn-line" href={`tel:${telefonoParaEnlace(phone)}`}><Icono n="phone" /><span>{es ? "Llamar" : "Call"}</span></a>
            <p><a href={`tel:${telefonoParaEnlace(phone)}`}>{phone}</a></p>
          </div>
        </div>
        <div className="dl">
          <a href={appStoreUrl}>{/* eslint-disable-next-line @next/next/no-img-element */}<img src="/academy/app-store-badge_en-us.svg" alt="App Store" width={120} height={40} /></a>
          <a className="gp" href={playStoreUrl}>{/* eslint-disable-next-line @next/next/no-img-element */}<img src="/academy/google-play-badge_en-us.png" alt="Google Play" width={646} height={250} /></a>
        </div>
        <div className="foot">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/academy/urbont-wordmark-white.png" alt="URBONT" width={1600} height={246} />
          <span>Premium Chauffeur Service · Miami</span>
          <a href="https://urbont.com">urbont.com</a>
        </div>
      </div>
    </footer>
  );
}

function Marco({ children }: { children: React.ReactNode }) {
  const { desdeLaApp, ajustes } = useAcademy();
  const [js, setJs] = useState(false);

  useEffect(() => {
    // Las reglas globales del diseño (desplazamiento suave) cuelgan de <html>, y solo mientras se está en Academy.
    const raiz = document.documentElement;
    raiz.classList.add("academy-root");
    setJs(true);
    return () => { raiz.classList.remove("academy-root", "academy-app"); };
  }, []);
  useEffect(() => {
    document.documentElement.classList.toggle("academy-app", desdeLaApp);
  }, [desdeLaApp]);

  return (
    <div className={`academy${js ? " js" : ""}${desdeLaApp ? " from-app" : ""}`} data-review={ajustes.showReviewTags ? "" : undefined}>
      <Encabezado />
      <main>{children}</main>
      <Pie />
    </div>
  );
}

export default function AcademyShell({ ajustes, mediaBase, children }: { ajustes: Ajustes; mediaBase: string; children: React.ReactNode }) {
  return (
    <AcademyProvider ajustes={ajustes} mediaBase={mediaBase}>
      <Marco>{children}</Marco>
    </AcademyProvider>
  );
}
