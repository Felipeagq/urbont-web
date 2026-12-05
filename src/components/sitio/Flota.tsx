"use client";

import React, { useEffect, useState } from "react";
import { useIdioma } from "./idioma";

const FOTOS = "/sitio/banco-de-fotos/12_vehiculos/";

const AUTOS = {
  sedan: {
    pestana: ["Sedán", "Sedan"], palabra: "SEDAN", foto: `${FOTOS}urbont_vehicle_sedan-2026_pexels-26691371.jpg`, nombre: "Urbont Premium",
    es: { tipo: "Lujo", texto: "Vehículos de alta gama con conductores de élite. Experiencia ejecutiva de principio a fin." },
    en: { tipo: "Luxury", texto: "High-end vehicles with elite drivers. Executive experience from start to finish." },
  },
  suv: {
    pestana: ["SUV", "SUV"], palabra: "SUV", foto: `${FOTOS}urbont_vehicle_suv-2026b_pexels-33525861.jpg`, nombre: "Urbont SUV",
    es: { tipo: "Grupos", texto: "Vehículos espaciosos para grupos de hasta 6 personas. Perfecto para familias o salidas con amigos." },
    en: { tipo: "Groups", texto: "Spacious vehicles for groups of up to 6 people. Perfect for families or outings with friends." },
  },
  van: {
    pestana: ["Van", "Van"], palabra: "VAN", foto: `${FOTOS}urbont_vehicle_van15_pexels-36377071.jpg`, nombre: "Urbont Pool",
    es: { tipo: "Compartido", texto: "Vans de hasta 15 pasajeros. Comparte el viaje con personas en tu misma ruta, ahorra dinero y reduce tu huella de carbono." },
    en: { tipo: "Shared", texto: "Vans for up to 15 passengers. Share your ride with people on the same route, save money and reduce your carbon footprint." },
  },
};

type Clave = keyof typeof AUTOS;

export default function Flota() {
  const { idioma, t } = useIdioma();
  const [actual, setActual] = useState<Clave>("sedan");
  const [cambiado, setCambiado] = useState(false);
  const auto = AUTOS[actual];
  const textos = auto[idioma];

  useEffect(() => {
    Object.values(AUTOS).forEach((a) => { new Image().src = a.foto; });
  }, []);

  /* Al cambiar de auto, los textos entran escalonados. */
  const clase = (base?: string) => [base, cambiado ? "fx-up" : ""].filter(Boolean).join(" ") || undefined;
  const retardo = (i: number) => ({ "--d": `${i * 70}ms` }) as React.CSSProperties;

  return (
    <div className="fleet">
      <div className="fleet-ph" data-rv="clip">
        <img key={`foto-${actual}`} id="f-img" className={cambiado ? "fx-swap" : undefined} src={auto.foto} alt={auto.nombre} />
        <span key={`palabra-${actual}`} id="f-word" className={`fleet-word${cambiado ? " fx-swap" : ""}`} aria-hidden="true">{auto.palabra}</span>
      </div>
      <div className="card fleet-info" data-rv="" style={{ "--d": "120ms" } as React.CSSProperties}>
        <div className="tabs" role="tablist" aria-label={t("Vehículos", "Vehicles")}>
          {(Object.keys(AUTOS) as Clave[]).map((clave) => (
            <button key={clave} type="button" role="tab" aria-selected={actual === clave} onClick={() => { setActual(clave); setCambiado(true); }}>
              {t(AUTOS[clave].pestana[0], AUTOS[clave].pestana[1])}
            </button>
          ))}
        </div>
        <span key={`tipo-${actual}`} id="f-tag" className={clase("tag")} style={retardo(0)}>{textos.tipo}</span>
        <h3 key={`nombre-${actual}`} id="f-name" className={clase()} style={{ ...retardo(1), margin: 0, fontWeight: 800, fontSize: "clamp(34px, 3.4vw, 48px)", letterSpacing: "-0.04em", lineHeight: 1 }}>
          {auto.nombre}
        </h3>
        <p key={`texto-${actual}`} id="f-desc" className={clase("lead")} style={{ ...retardo(2), fontSize: "16px" }}>{textos.texto}</p>
        <div style={{ marginTop: "auto", display: "flex", flexWrap: "wrap", gap: "10px", paddingTop: "8px" }}>
          <a className="btn btn-gold" href="/login">
            <span>{t("Regístrate", "Sign up")}</span>{" "}
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
          </a>
          <a className="btn btn-line" href="/pasajeros#servicios"><span>{t("Saber más", "Learn more")}</span></a>
        </div>
      </div>
    </div>
  );
}
