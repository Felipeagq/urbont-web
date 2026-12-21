"use client";

import { useRef, useState, type CSSProperties } from "react";
import type { Bi } from "@/lib/academy";
import { useAcademy } from "./contexto";
import { useAparicion } from "./hooks";
import { Icono, Tx } from "./texto";

/** Una lista de verificación que se va marcando; la barra avanza y al completarla dice «listo». */
export default function Revision({ titulo, items, listo }: { titulo: Bi; items: Bi[]; listo?: Bi }) {
  const { idioma } = useAcademy();
  const es = idioma === "es";
  const [marcados, setMarcados] = useState<boolean[]>(() => items.map(() => false));
  const raiz = useRef<HTMLDivElement>(null);
  const primero = useRef<HTMLInputElement>(null);
  useAparicion(raiz);

  const n = marcados.filter(Boolean).length;
  const completo = items.length > 0 && n === items.length;
  const estilo = { "--p": items.length ? n / items.length : 0 } as CSSProperties;

  return (
    <div ref={raiz}>
      <div className={`check fade${completo ? " done" : ""}`} style={estilo}>
        <h2><Tx v={titulo} /></h2>
        <div className="bar"><i /></div>
        {items.map((it, i) => (
          <label key={i}>
            <input
              ref={i === 0 ? primero : undefined}
              type="checkbox" checked={marcados[i] ?? false}
              onChange={(e) => setMarcados((m) => m.map((v, k) => (k === i ? e.target.checked : v)))}
            />
            <span><Tx v={it} /></span>
          </label>
        ))}
        <div className="end">
          <p className="ok" role="status">
            <Icono n="yes" />
            <span>{listo && (listo.en || listo.es) ? <Tx v={listo} /> : es ? "Todo listo." : "All set."}</span>
          </p>
          <button
            className="btn btn-out again" type="button"
            onClick={() => { setMarcados(items.map(() => false)); primero.current?.focus({ preventScroll: true }); }}
          >
            {es ? "Empezar de nuevo" : "Start over"}
          </button>
        </div>
      </div>
    </div>
  );
}
