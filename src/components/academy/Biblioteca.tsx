"use client";

import Link from "next/link";
import { useMemo, useRef, useState, type CSSProperties } from "react";
import {
  numero, plano, texto, textosDeBusqueda, urlDeMedia,
  type BibliotecaAcademy,
} from "@/lib/academy";
import { useAcademy } from "./contexto";
import { useAparicion } from "./hooks";
import Revision from "./Revision";
import { Icono, Marcado, Tx } from "./texto";

const pos = (p: string | undefined) => ({ "--pos": p ?? "50% 50%" }) as CSSProperties;

/** La portada de una biblioteca: buscador, una tarjeta por tutorial y la revisión de un minuto. */
export default function Biblioteca({ datos }: { datos: BibliotecaAcademy }) {
  const { category: cat, tutorials } = datos;
  const { idioma, mediaBase, enlace } = useAcademy();
  const es = idioma === "es";
  const [consulta, setConsulta] = useState("");
  const raiz = useRef<HTMLDivElement>(null);
  useAparicion(raiz, tutorials.length);

  // Todo lo que cada tutorial dice, en el idioma activo, ya sin tildes.
  const indice = useMemo(() => tutorials.map((t) => {
    const cabeza = [texto(t.title, idioma), texto(t.phrase, idioma)].join(" ");
    const cuerpo = textosDeBusqueda(t.blocks, idioma);
    return { cabeza, cuerpo, plano: plano(`${cabeza} ${cuerpo.join(" ")}`), planoCabeza: plano(cabeza) };
  }), [tutorials, idioma]);

  const palabras = plano(consulta).split(/\s+/).filter(Boolean);
  const contiene = (s: string) => palabras.every((w) => s.includes(w));
  const resultados = tutorials.map((t, i) => {
    const ix = indice[i];
    const ok = !palabras.length || contiene(ix.plano);
    // Si lo que se buscó no está en el título, se enseña la línea donde sí aparece.
    const linea = palabras.length && !contiene(ix.planoCabeza)
      ? (ix.cuerpo.find((s) => contiene(plano(s))) ?? ix.cuerpo.find((s) => plano(s).includes(palabras[0])) ?? "")
      : "";
    return { t, i, ok, linea };
  });
  const visibles = resultados.filter((r) => r.ok);
  const buscando = palabras.length > 0;
  const guia = cat.resources[0];
  const archivoGuia = guia ? (idioma === "es" && guia.file.es ? guia.file.es : guia.file.en) : "";

  return (
    <div ref={raiz}>
      <div id="library">
        <section className="lhero cut" style={{ "--after": "var(--ice)" } as CSSProperties}>
          {cat.heroImage && (
            <div className="pic">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={urlDeMedia(mediaBase, cat.heroImage.path)} alt="" />
            </div>
          )}
          <div className="wrap">
            <p className="kicker"><Tx v={cat.heroKicker} /></p>
            <h1><Tx v={cat.heroTitle} /></h1>
            <p className="sub"><Tx v={cat.heroSub} /></p>
            <form className="search" role="search" onSubmit={(e) => { e.preventDefault(); (document.activeElement as HTMLElement | null)?.blur(); }}>
              <Icono n="search" />
              <input
                type="search" autoComplete="off" enterKeyHint="search" value={consulta}
                onChange={(e) => setConsulta(e.target.value)}
                placeholder={es ? "Busca un procedimiento" : "Search a procedure"}
                aria-label={es ? "Busca un procedimiento" : "Search a procedure"}
              />
            </form>
          </div>
        </section>

        <section className="cats">
          <div className="wrap">
            <div className={`catg${buscando ? " filtered" : ""}`}>
              {!buscando && (cat.checklist || archivoGuia) && (
                <div className="quick">
                  {cat.checklist && (
                    <a href="#check"><Icono n="list" /><span><Tx v={cat.checklist.title} /></span><Icono n="down" /></a>
                  )}
                  {archivoGuia && (
                    <a href={urlDeMedia(mediaBase, archivoGuia)} target="_blank" rel="noopener">
                      <Icono n="pdf" /><span><Tx v={guia.title} /></span><Icono n="right" />
                    </a>
                  )}
                </div>
              )}
              {resultados.map(({ t, i, ok, linea }) => (
                <Link
                  key={t.slug} className="cat" hidden={!ok}
                  href={enlace(`/academy/${cat.slug}/${t.slug}`)}
                >
                  <span className="ct"><b>{numero(i)}</b><Icono n={t.icon} s={32} w={1.3} /></span>
                  <span className="cn">
                    <strong><Tx v={t.title} /></strong>
                    {linea ? <span className="hit"><Marcado>{linea}</Marcado></span> : <span className="cp"><Tx v={t.phrase} /></span>}
                  </span>
                  <Icono n="right" />
                </Link>
              ))}
            </div>
            {visibles.length === 0 && (
              <p className="none" role="status">{tutorials.length === 0 ? (es ? "Pronto habrá tutoriales aquí." : "Tutorials are coming soon.") : es ? "Sin resultados." : "No results."}</p>
            )}
          </div>
        </section>
      </div>

      {cat.checklist && (
        <div className="wrap ckw">
          <section className="sec" id="check">
            <Revision titulo={cat.checklist.title} items={cat.checklist.items} listo={cat.checklist.done} />
          </section>
        </div>
      )}
    </div>
  );
}
