"use client";

import { useEffect, type RefObject } from "react";

/**
 * Aparición suave: los elementos con clase `fade` entran al verse. Con «reducir
 * movimiento» (o sin IntersectionObserver) se muestran de una vez.
 */
export function useAparicion(raiz: RefObject<HTMLElement | null>, dependencia?: unknown) {
  useEffect(() => {
    const el = raiz.current;
    if (!el) return;
    const items = Array.from(el.querySelectorAll<HTMLElement>(".fade:not(.in)"));
    const calma = window.matchMedia("(prefers-reduced-motion:reduce)").matches;
    if (calma || !("IntersectionObserver" in window)) {
      items.forEach((e) => e.classList.add("in"));
      return;
    }
    const obs = new IntersectionObserver((entradas) => {
      entradas.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("in"); obs.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -6% 0px" });
    items.forEach((e) => obs.observe(e));
    return () => obs.disconnect();
  }, [raiz, dependencia]);
}

export function prefiereCalma(): boolean {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion:reduce)").matches;
}

/** La línea de tiempo (`.tl`) se va rellenando a medida que se baja: pone `--p` de 0 a 1. */
export function useProgresoDeLinea(raiz: RefObject<HTMLElement | null>, dependencia?: unknown) {
  useEffect(() => {
    const el = raiz.current;
    if (!el) return;
    const lineas = Array.from(el.querySelectorAll<HTMLElement>(".tl"));
    if (!lineas.length) return;
    const calma = prefiereCalma();
    let pendiente = false;
    const poner = () => {
      pendiente = false;
      const H = window.innerHeight;
      lineas.forEach((tl) => {
        const t = tl.getBoundingClientRect();
        tl.style.setProperty("--p", calma ? "1" : Math.max(0, Math.min(1, (H * 0.62 - t.top) / t.height)).toFixed(3));
      });
    };
    const pedir = () => { if (!pendiente) { pendiente = true; requestAnimationFrame(poner); } };
    window.addEventListener("scroll", pedir, { passive: true });
    window.addEventListener("resize", pedir);
    poner();
    return () => { window.removeEventListener("scroll", pedir); window.removeEventListener("resize", pedir); };
  }, [raiz, dependencia]);
}
