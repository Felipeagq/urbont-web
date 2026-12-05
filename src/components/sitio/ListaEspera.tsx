"use client";

import React, { useState } from "react";
import { abrirCorreo } from "./correo";
import { useIdioma } from "./idioma";

export default function ListaEspera() {
  const { t } = useIdioma();
  const [correo, setCorreo] = useState("");
  const [enviado, setEnviado] = useState(false);

  const enviar = (e: React.FormEvent) => {
    e.preventDefault();
    abrirCorreo(t("Lista de espera de Urbont", "Urbont waitlist"), [`${t("Correo", "Email")}: ${correo}`]);
    setEnviado(true);
  };

  return (
    <form
      id="waitlist"
      className="card grid split"
      data-rv=""
      onSubmit={enviar}
      style={{ gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1fr)", gap: "28px", alignItems: "center", padding: "clamp(26px, 4vw, 52px)", borderRadius: "32px", background: "radial-gradient(80% 140% at 100% 0%, rgba(210,174,106,0.18), transparent 60%), var(--card)" }}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
        <span className="ey">{t("Únete a la lista de espera", "Join the waitlist")}</span>
        <h2 className="h2">
          <span>{t("Sé el primero", "Be first")}</span> <span className="g">{t("en tu ciudad", "in your city")}</span>
        </h2>
        <p className="lead">
          {t(
            "Urbont está creciendo rápido. Ingresa tu correo y sé el primero en saber cuando lancemos en tu área.",
            "Urbont is expanding fast. Enter your email and be the first to know when we launch in your area.",
          )}
        </p>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        <label htmlFor="wl-email" style={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)" }}>{t("Correo electrónico", "Email")}</label>
        <div className="wl">
          <input id="wl-email" type="email" required autoComplete="email" placeholder={t("tu@correo.com", "you@email.com")} value={correo} onChange={(e) => setCorreo(e.target.value)} />
          <button type="submit">{t("Unirse a la lista", "Join waitlist")}</button>
        </div>
        {enviado && (
          <span role="status" style={{ fontSize: "14px", color: "var(--green)" }}>
            {t("Abrimos tu correo: envía el mensaje para quedar en la lista.", "We opened your email app: send the message to join the list.")}
          </span>
        )}
      </div>
    </form>
  );
}
