"use client";

import { useEffect, useMemo, useRef } from "react";
import { useAcademy } from "./contexto";
import { activarPaginaFija } from "./fijas/comportamiento";

type Pagina = ReturnType<typeof activarPaginaFija>;

/**
 * Una página hecha en el código (Valet, Pasajero). Su HTML es estático y propio, así que se
 * inserta tal cual; el idioma y el comportamiento los aplica `activarPaginaFija`.
 * Nunca recibe contenido del panel.
 */
export default function PaginaFija({ html }: { html: string }) {
  const { idioma } = useAcademy();
  const raiz = useRef<HTMLDivElement>(null);
  const pagina = useRef<Pagina | null>(null);

  useEffect(() => {
    if (!raiz.current) return;
    pagina.current = activarPaginaFija(raiz.current, idioma);
    return () => { pagina.current?.destruir(); pagina.current = null; };
    // El idioma inicial solo importa al montar; los cambios los atiende el efecto de abajo.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => { pagina.current?.aplicarIdioma(idioma); }, [idioma]);

  // El objeto debe conservar su identidad: si cambia en cada render, React vuelve a escribir
  // el HTML, reemplaza los nodos y se pierden el idioma aplicado y los listeners.
  const contenido = useMemo(() => ({ __html: html }), [html]);
  return <div ref={raiz} dangerouslySetInnerHTML={contenido} />;
}
