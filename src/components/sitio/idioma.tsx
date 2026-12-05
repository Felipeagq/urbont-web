"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/i18n";

/**
 * Idioma de la landing. Usa el mismo estado que el resto de la web, pero solo
 * tiene textos en español e inglés: con zh, fr o pt se muestra en inglés.
 *
 * El primer render es siempre en inglés, igual que el del servidor, para que la
 * hidratación coincida aunque el visitante tenga guardado el español.
 */
export function useIdioma() {
  const { lang, setLang } = useLanguage();
  const [montado, setMontado] = useState(false);
  useEffect(() => setMontado(true), []);
  const idioma: "es" | "en" = montado && lang === "es" ? "es" : "en";
  const t = (es: string, en: string) => (idioma === "es" ? es : en);
  return { idioma, t, setIdioma: setLang };
}

export function useTitulo(es: string, en: string) {
  const { idioma } = useIdioma();
  useEffect(() => {
    document.title = idioma === "es" ? es : en;
    document.documentElement.lang = idioma;
  }, [idioma, es, en]);
}
