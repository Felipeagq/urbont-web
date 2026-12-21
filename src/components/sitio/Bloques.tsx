"use client";

import React from "react";
import { useIdioma } from "./idioma";

/* Enlaces de las tiendas, para toda la landing. */
const APP_STORE_URL = "https://apps.apple.com/us/app/urbont-mobile/id6814864866";
const PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=com.urbont.app";

const ICONO = "/sitio/4_Icono-app/urbont_icono-app_192.png";

export function IconoApp({ lado }: { lado: number }) {
  return <img className="app-ico" src={ICONO} alt="" width={lado} height={lado} />;
}

export function Logo() {
  return (
    <>
      <img className="logo-l" src="/sitio/1_Logo-completo/URBONT_logo-completo_marino.png" alt="Urbont" />
      <img className="logo-d" src="/sitio/1_Logo-completo/URBONT_logo-completo_blanco.png" alt="Urbont" />
    </>
  );
}

function Tienda({ url, nombre, antetitulo, variante, icono }: {
  url: string; nombre: string; antetitulo: string; variante: string; icono: React.ReactNode;
}) {
  return (
    <a
      className={`store ${variante}`}
      href={url || "#"}
      aria-label={nombre}
      onClick={url ? undefined : (e) => e.preventDefault()}
    >
      {icono}
      <span className="t">
        <span className="s1">{antetitulo}</span>
        <span className="s2">{nombre}</span>
      </span>
    </a>
  );
}

export function Tiendas({ variante = "", conIcono = false }: { variante?: string; conIcono?: boolean }) {
  const { t } = useIdioma();
  return (
    <div className="stores">
      {conIcono && (
        <span className="app-tile" aria-hidden="true">
          <IconoApp lado={54} />
        </span>
      )}
      <Tienda
        url={APP_STORE_URL}
        nombre="App Store"
        antetitulo={t("Consíguelo en el", "Get it on the")}
        variante={variante}
        icono={
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M16.4 12.6c0-2.4 2-3.5 2-3.6-1.1-1.6-2.8-1.8-3.4-1.8-1.4-.1-2.8.9-3.5.9s-1.9-.8-3.1-.8C6.8 7.3 5.3 8.2 4.5 9.7c-1.7 2.9-.4 7.2 1.2 9.6.8 1.2 1.8 2.5 3 2.4 1.2 0 1.7-.8 3.1-.8s1.9.8 3.1.8c1.3 0 2.1-1.2 2.9-2.4.9-1.3 1.3-2.6 1.3-2.7 0 0-2.7-1-2.7-4zM14.2 5.6c.7-.8 1.1-1.9 1-3-1 0-2.1.7-2.8 1.5-.6.7-1.2 1.8-1 2.9 1.1.1 2.1-.6 2.8-1.4z" />
          </svg>
        }
      />
      <Tienda
        url={PLAY_STORE_URL}
        nombre="Google Play"
        antetitulo={t("DISPONIBLE EN", "AVAILABLE ON")}
        variante={variante}
        icono={
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
            <path d="M5 3l14 9-14 9V3z" />
            <path d="M5 3l9 9-9 9" />
          </svg>
        }
      />
    </div>
  );
}

export function BloqueDescarga() {
  const { t } = useIdioma();
  return (
    <div className="dl" data-rv="">
      <div className="dl-tx">
        <span className="ey">{t("Descarga gratis", "Free download")}</span>
        <h2 className="h2">
          <span>{t("Tu próximo viaje está", "Your next ride is just")}</span>{" "}
          <span className="g">{t("a un tap de distancia", "one tap away")}</span>
        </h2>
        <p className="lead">
          {t(
            "Descarga Urbont hoy y recibe un descuento especial en tus primeros 3 viajes. Bienvenida a la nueva movilidad.",
            "Download Urbont today and get a special discount on your first 3 rides. Welcome to the new mobility.",
          )}
        </p>
        <div className="app-row">
          <IconoApp lado={64} />
          <span>
            <b>Urbont</b>
            <small>{t("Viajes y movilidad", "Rides and mobility")}</small>
            <span className="app-stars" aria-label="4.9">★★★★★ <em>4.9</em></span>
          </span>
        </div>
        <Tiendas />
        <span className="small">Available on iOS &amp; Android</span>
      </div>
      <div className="ph">
        <img
          src="/sitio/banco-de-fotos/01_llegada-chofer-puerta/urbont_llegada-chofer-puerta_01_pexels-7594130.jpg"
          alt=""
          style={{ objectPosition: "40% 50%" }}
        />
        <span className="dl-badge glass">
          <IconoApp lado={46} />
          <span>
            <b>{t("La app Urbont", "The Urbont app")}</b>
            <small>{t("Tu chofer a un tap", "Your chauffeur, one tap away")}</small>
          </span>
        </span>
      </div>
    </div>
  );
}
