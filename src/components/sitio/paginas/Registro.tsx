"use client";

/*
 * Registro por rol. La propuesta traia un formulario que no enviaba datos:
 * pasajero, conductor y valet van ahora a sus flujos reales, y empresas abre
 * un correo ya escrito.
 */

import React, { useEffect, useState } from "react";
import { Tiendas } from "../Bloques";
import { abrirCorreo } from "../correo";
import { useIdioma, useTitulo } from "../idioma";

type Rol = "rider" | "driver" | "valet" | "biz";

const ROLES: Array<{ rol: Rol; pestana: [string, string] }> = [
  { rol: "rider", pestana: ["Pasajero", "Passenger"] },
  { rol: "driver", pestana: ["Conductor", "Driver"] },
  { rol: "valet", pestana: ["Valet Front Desk", "Valet Front Desk"] },
  { rol: "biz", pestana: ["Empresas", "Business"] },
];

const FLUJOS: Record<Exclude<Rol, "biz">, { destino: string; texto: [string, string]; boton: [string, string] }> = {
  rider: {
    destino: "/login",
    texto: ["Tu cuenta de pasajero se crea con tu número de teléfono: te enviamos un código y listo.", "Your passenger account is created with your phone number: we text you a code and you're in."],
    boton: ["Continuar con mi teléfono", "Continue with my phone"],
  },
  driver: {
    destino: "/conductor",
    texto: ["Ten a mano tu licencia, el registro del vehículo y el seguro: la solicitud te los pedirá.", "Have your license, vehicle registration and insurance at hand: the application asks for them."],
    boton: ["Empezar mi solicitud", "Start my application"],
  },
  valet: {
    destino: "/valet",
    texto: ["Solicitud de Valet Front Desk para hoteles, restaurantes, centros de eventos y edificios corporativos.", "Valet Front Desk application for hotels, restaurants, event centers and corporate buildings."],
    boton: ["Empezar mi solicitud", "Start my application"],
  },
};

const CIUDADES = ["Miami", "Orlando", "Fort Lauderdale", "Tampa", "Atlanta", "Houston", "Dallas", "Chicago", "New York", "Los Angeles"];

const FLECHA = (
  <span style={{ width: "28px", height: "28px", borderRadius: "50%", background: "var(--gold)", color: "#0A0F14", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
  </span>
);

/* .form es siempre blanco y subraya sus enlaces: el boton fija color y quita el subrayado. */
const ESTILO_BOTON: React.CSSProperties = { height: "58px", background: "var(--navy)", color: "#FFFFFF", textDecoration: "none" };

function FormularioEmpresas() {
  const { t } = useIdioma();
  const [revisar, setRevisar] = useState(false);
  const [abierto, setAbierto] = useState(false);

  const enviar = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formulario = e.currentTarget;
    const completo = formulario.checkValidity();
    setRevisar(!completo);
    setAbierto(completo);
    if (!completo) {
      formulario.querySelector<HTMLElement>("input:invalid, select:invalid")?.focus();
      return;
    }
    const datos = new FormData(formulario);
    const campo = (nombre: string) => String(datos.get(nombre) ?? "");
    abrirCorreo(`Urbont Business: ${campo("empresa")}`, [
      `${t("Nombre", "Name")}: ${campo("nombre")}`,
      `${t("Correo", "Email")}: ${campo("correo")}`,
      `${t("Teléfono", "Phone")}: ${campo("telefono")}`,
      `${t("Ciudad", "City")}: ${campo("ciudad")}`,
      `${t("Empresa", "Company")}: ${campo("empresa")}`,
      `${t("Servicio", "Service")}: ${campo("servicio")}`,
    ]);
  };

  return (
    <form onSubmit={enviar} noValidate style={{ display: "contents" }}>
      <fieldset className="fields">
        <div className="field"><label htmlFor="r-name">{t("Nombre completo", "Full name")}</label><input id="r-name" name="nombre" type="text" autoComplete="name" required /></div>
        <div className="field"><label htmlFor="r-email">{t("Correo electrónico", "Email")}</label><input id="r-email" name="correo" type="email" autoComplete="email" required /></div>
        <div className="field"><label htmlFor="r-phone">{t("Teléfono", "Phone")}</label><input id="r-phone" name="telefono" type="tel" autoComplete="tel" required /></div>
        <div className="field">
          <label htmlFor="r-city">{t("Ciudad", "City")}</label>
          <select id="r-city" name="ciudad" required defaultValue="">
            <option value="">{t("Selecciona…", "Select…")}</option>
            {CIUDADES.map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>
        <div className="field"><label htmlFor="e-company">{t("Empresa", "Company")}</label><input id="e-company" name="empresa" type="text" autoComplete="organization" required /></div>
        <div className="field">
          <label htmlFor="e-need">{t("Servicio", "Service")}</label>
          <select id="e-need" name="servicio" required defaultValue="">
            <option value="">{t("Selecciona…", "Select…")}</option>
            <option>Urbont Business</option>
            <option>Urbont Valet</option>
          </select>
        </div>
      </fieldset>
      <label className="check">
        <input type="checkbox" name="consentimiento" required />
        <span>
          <span>{t("Acepto los", "I accept the")}</span> <a href="/terms">{t("Términos de servicio", "Terms of service")}</a>{" "}
          <span>{t("y la", "and the")}</span> <a href="/privacy">{t("Privacidad", "Privacy policy")}</a>.
        </span>
      </label>
      <button type="submit" className="btn" style={ESTILO_BOTON}><span>{t("Enviar por correo", "Send by email")}</span>{FLECHA}</button>
      {revisar && <span role="alert" style={{ fontSize: "14px", color: "#C2353A", fontWeight: 700 }}>{t("Completa todos los campos.", "Please fill in every field.")}</span>}
      {abierto && <span role="status" style={{ fontSize: "14px", color: "#157A4D", fontWeight: 700 }}>{t("Abrimos tu correo: envía el mensaje para que llegue al equipo.", "We opened your email app: send the message so it reaches our team.")}</span>}
    </form>
  );
}

export default function Registro() {
  const { t } = useIdioma();
  useTitulo("Urbont · Regístrate", "Urbont · Sign up");
  const [rol, setRol] = useState<Rol>("rider");

  useEffect(() => {
    const pedido = new URLSearchParams(window.location.search).get("rol");
    if (ROLES.some((r) => r.rol === pedido)) setRol(pedido as Rol);
  }, []);

  return (
    <main>
      <section className="phead sec" style={{ paddingTop: "130px", position: "relative" }}>
        <div aria-hidden="true" style={{ position: "absolute", inset: 0, background: "radial-gradient(60% 50% at 85% 10%, rgba(210,174,106,0.16), transparent 70%), radial-gradient(50% 60% at 0% 100%, rgba(143,176,204,0.12), transparent 70%)", pointerEvents: "none" }} />
        <div className="wrap grid split" style={{ position: "relative", gridTemplateColumns: "minmax(0, 0.8fr) minmax(0, 1.2fr)", gap: "clamp(28px, 4vw, 64px)", alignItems: "start" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            <h1 className="h1 enter" style={{ fontSize: "clamp(44px, 5.4vw, 80px)", "--d": "150ms" } as React.CSSProperties}>{t("Regístrate", "Sign up")}</h1>
            <div className="enter" style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "15px", color: "var(--soft)", "--d": "270ms" } as React.CSSProperties}>
              <a href="mailto:contact@urbont.com">contact@urbont.com</a>
              <a href="tel:+18666407712">+1 (866) 640-7712</a>
              <a href="https://wa.me/15616632691" target="_blank" rel="noopener">WhatsApp +1 (561) 663-2691</a>
            </div>
            <div className="enter" style={{ "--d": "390ms" } as React.CSSProperties}><Tiendas /></div>
          </div>

          <div className="form enter" style={{ "--d": "510ms" } as React.CSSProperties}>
            <div className="rtabs" role="tablist" aria-label={t("Registro", "Sign up")}>
              {ROLES.map(({ rol: r, pestana }) => (
                <button key={r} type="button" role="tab" aria-selected={rol === r} onClick={() => setRol(r)}>{t(...pestana)}</button>
              ))}
            </div>
            {rol === "biz" ? (
              <FormularioEmpresas />
            ) : (
              <>
                <p className="lead" style={{ color: "#4A5F72" }}>{t(...FLUJOS[rol].texto)}</p>
                <a className="btn" href={FLUJOS[rol].destino} style={ESTILO_BOTON}><span>{t(...FLUJOS[rol].boton)}</span>{FLECHA}</a>
              </>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
