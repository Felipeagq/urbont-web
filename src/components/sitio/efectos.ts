"use client";

import { useEffect, type RefObject } from "react";

/** Movimiento de la landing: aparicion al hacer scroll, parallax, inclinacion y videos. */
export function useEfectos(raiz: RefObject<HTMLDivElement | null>, ruta: string) {
  useEffect(() => {
    const ub = raiz.current;
    if (!ub) return undefined;
    const html = document.documentElement;
    html.classList.add("js");
    try { if (localStorage.getItem("urbont-theme") === "dark") html.setAttribute("data-theme", "dark"); } catch {}

    const limpiar: Array<() => void> = [];
    const escuchar = (destino: EventTarget, tipo: string, fn: EventListener, opciones?: AddEventListenerOptions) => {
      destino.addEventListener(tipo, fn, opciones);
      limpiar.push(() => destino.removeEventListener(tipo, fn, opciones));
    };
    const reducido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let pendientes = Array.from(ub.querySelectorAll<HTMLElement>("[data-rv]"));
    const mostrar = (el: Element) => el.classList.add("in");
    if ("IntersectionObserver" in window && !reducido) {
      const observador = new IntersectionObserver(
        (entradas) => entradas.forEach((e) => {
          if (e.isIntersecting) { mostrar(e.target); observador.unobserve(e.target); }
        }),
        { threshold: 0.12, rootMargin: "0px 0px -5% 0px" },
      );
      pendientes.forEach((el) => observador.observe(el));
      limpiar.push(() => observador.disconnect());
    } else {
      pendientes.forEach(mostrar);
    }

    let esperando = false;
    const fotograma = () => {
      esperando = false;
      const y = window.scrollY;
      const maximo = html.scrollHeight - window.innerHeight;
      const barra = ub.querySelector<HTMLElement>(".progress");
      if (barra) barra.style.transform = `scaleX(${maximo > 0 ? y / maximo : 0})`;
      // Red de seguridad: un salto largo puede dejar elementos sin avisar al observador.
      pendientes = pendientes.filter((el) => {
        if (el.classList.contains("in")) return false;
        if (el.getBoundingClientRect().top < window.innerHeight * 0.95) { mostrar(el); return false; }
        return true;
      });
      const portada = ub.querySelector<HTMLElement>(".hero > img");
      if (portada && !reducido && y < window.innerHeight) portada.style.translate = `0 ${y * 0.25}px`;
    };
    escuchar(window, "scroll", () => {
      if (!esperando) { esperando = true; requestAnimationFrame(fotograma); }
    }, { passive: true });
    fotograma();

    if (!reducido && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      ub.querySelectorAll<HTMLElement>(".tilt").forEach((el) => {
        escuchar(el, "pointermove", ((e: PointerEvent) => {
          const r = el.getBoundingClientRect();
          const x = (e.clientX - r.left) / r.width;
          const y = (e.clientY - r.top) / r.height;
          el.style.transition = "transform .25s var(--ease)";
          el.style.transform = `perspective(1000px) rotateX(${(0.5 - y) * 4}deg) rotateY(${(x - 0.5) * 4}deg)`;
        }) as EventListener);
        escuchar(el, "pointerleave", () => { el.style.transition = ""; el.style.transform = ""; });
      });
    }

    // Los videos de fondo tienen que ir silenciados para arrancar solos en el celular.
    ub.querySelectorAll<HTMLVideoElement>("video[autoplay]").forEach((video) => {
      video.muted = true;
      video.defaultMuted = true;
      video.playsInline = true;
      const reproducir = () => { video.play().catch(() => {}); };
      reproducir();
      escuchar(video, "loadeddata", reproducir, { once: true });
      ["touchstart", "pointerdown", "scroll"].forEach((tipo) => escuchar(window, tipo, reproducir, { once: true, passive: true }));
      escuchar(document, "visibilitychange", () => { if (!document.hidden) reproducir(); });
    });

    // Un enlace a una pregunta concreta la abre.
    const ancla = window.location.hash.slice(1);
    const pregunta = ancla ? document.getElementById(ancla) : null;
    if (pregunta instanceof HTMLDetailsElement) pregunta.open = true;

    return () => limpiar.forEach((fn) => fn());
  }, [raiz, ruta]);
}
