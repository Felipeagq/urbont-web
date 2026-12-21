"use client";

/**
 * Lo que comparten todas las páginas de Academy: el idioma, si se abrió desde la
 * app (`?source=app`) y los ajustes generales.
 *
 * El idioma arranca en inglés (igual que el resto de la web mientras se monta) y
 * pasa al pedido en `?lang=`, o al último elegido. Los enlaces internos llevan
 * `?lang=` y `?source=app` para que ambos sobrevivan aunque la app bloquee el
 * almacenamiento del navegador.
 */

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { Ajustes, Bi, Idioma } from "@/lib/academy";
import { texto } from "@/lib/academy";

const CLAVE_IDIOMA = "urbont-academy-lang";
const CLAVE_ORIGEN = "urbont-source";

interface Valor {
  idioma: Idioma;
  setIdioma: (i: Idioma) => void;
  desdeLaApp: boolean;
  ajustes: Ajustes;
  mediaBase: string;
  /** Una dirección interna con el idioma y el origen pegados. */
  enlace: (ruta: string) => string;
  /** Un texto en el idioma activo (con el inglés de respaldo). */
  t: (par: Bi | undefined | null) => string;
}

const Ctx = createContext<Valor | null>(null);

export function useAcademy(): Valor {
  const v = useContext(Ctx);
  if (!v) throw new Error("useAcademy fuera de AcademyProvider");
  return v;
}

function leer(almacen: "localStorage" | "sessionStorage", clave: string): string | null {
  try { return window[almacen].getItem(clave); } catch { return null; }
}
function guardar(almacen: "localStorage" | "sessionStorage", clave: string, valor: string) {
  try { window[almacen].setItem(clave, valor); } catch { /* sin almacenamiento: el idioma viaja en la dirección */ }
}

export function AcademyProvider({ ajustes, mediaBase, children }: { ajustes: Ajustes; mediaBase: string; children: React.ReactNode }) {
  const [idioma, setIdiomaEstado] = useState<Idioma>("en");
  const [desdeLaApp, setDesdeLaApp] = useState(false);
  const [montado, setMontado] = useState(false);

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    if (q.get("source") === "app") guardar("sessionStorage", CLAVE_ORIGEN, "app");
    setDesdeLaApp(q.get("source") === "app" || leer("sessionStorage", CLAVE_ORIGEN) === "app");
    const pedido = q.get("lang") ?? leer("localStorage", CLAVE_IDIOMA);
    setIdiomaEstado(pedido === "es" ? "es" : "en");
    setMontado(true);
  }, []);

  const setIdioma = useCallback((i: Idioma) => {
    setIdiomaEstado(i);
    guardar("localStorage", CLAVE_IDIOMA, i);
  }, []);

  useEffect(() => { document.documentElement.lang = idioma; }, [idioma]);

  const valor = useMemo<Valor>(() => ({
    idioma, setIdioma, desdeLaApp, ajustes, mediaBase,
    enlace: (ruta) => {
      if (!montado) return ruta;
      const [base, ancla] = ruta.split("#");
      return `${base}?lang=${idioma}${desdeLaApp ? "&source=app" : ""}${ancla ? `#${ancla}` : ""}`;
    },
    t: (par) => texto(par, idioma),
  }), [idioma, setIdioma, desdeLaApp, ajustes, mediaBase, montado]);

  return <Ctx.Provider value={valor}>{children}</Ctx.Provider>;
}
