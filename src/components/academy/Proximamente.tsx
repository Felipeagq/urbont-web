"use client";

import Link from "next/link";
import { useAcademy } from "./contexto";

/** Lo que se ve cuando la API no responde o todavía no hay nada publicado. */
export default function Proximamente() {
  const { idioma, enlace } = useAcademy();
  const es = idioma === "es";
  return (
    <section className="who" style={{ minHeight: "60svh" }}>
      <div className="wrap">
        <p className="kicker">Urbont Academy</p>
        <h2 style={{ margin: "20px 0 12px" }}>{es ? "Próximamente." : "Coming soon."}</h2>
        <p style={{ maxWidth: "40ch", color: "rgba(255,255,255,.86)" }}>
          {es ? "Estamos preparando las guías. Vuelve en un momento." : "We are getting the guides ready. Please check back shortly."}
        </p>
        <p style={{ marginTop: 24 }}><Link className="btn btn-gold" href={enlace("/academy")}>{es ? "Ir al inicio" : "Go to the start"}</Link></p>
      </div>
    </section>
  );
}
