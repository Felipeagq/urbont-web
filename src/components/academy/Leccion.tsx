"use client";

import Link from "next/link";
import { useRef, useState, type CSSProperties } from "react";
import { fechaDeActualizacion, numero, urlDeMedia, type BibliotecaAcademy } from "@/lib/academy";
import Bloques from "./Bloques";
import { useAcademy } from "./contexto";
import { useAparicion, useProgresoDeLinea } from "./hooks";
import Reproductor from "./Reproductor";
import { Icono, Tx } from "./texto";

/** La página de un tutorial: video con capítulos a un lado y las instrucciones al otro. */
export default function Leccion({ datos, slug }: { datos: BibliotecaAcademy; slug: string }) {
  const { category: cat, tutorials } = datos;
  const { idioma, mediaBase, enlace } = useAcademy();
  const es = idioma === "es";
  const [tab, setTab] = useState(0);
  const raiz = useRef<HTMLDivElement>(null);
  useAparicion(raiz, slug);
  useProgresoDeLinea(raiz, slug);

  const i = tutorials.findIndex((t) => t.slug === slug);
  const t = tutorials[i];
  if (!t) return null;
  const siguiente = tutorials[i + 1];
  const cover = t.cover;
  const estiloCover: CSSProperties | undefined = cover
    ? { objectPosition: cover.pos, ...(cover.zoom ? { transform: `scale(${cover.zoom})`, transformOrigin: cover.pos } : {}) }
    : undefined;
  const poster = cover ? urlDeMedia(mediaBase, cover.path) : "";
  const video = t.video && (t.video.en || t.video.es) ? t.video : null;

  return (
    <div ref={raiz}>
      <header className="lh">
        <div className="wrap">
          <Link className="tolib" href={enlace(`/academy/${cat.slug}`)}>
            <Icono n="left" /><span><Tx v={cat.heroKicker.en || cat.heroKicker.es ? cat.heroKicker : cat.name} /></span>
          </Link>
          <p className="ln" aria-hidden="true">{numero(i)}</p>
          <h1><Tx v={t.title} /></h1>
          <p className="up">{es ? "Actualizado" : "Updated"} {fechaDeActualizacion(t.updated, idioma)}</p>
        </div>
      </header>

      <div className="lg">
        <aside className={`lv${video ? "" : " lsoon"}`}>
          {video ? (
            <Reproductor
              titulo={video.title} tbc={video.tbc} inicio={video.start} en={video.en} es={video.es}
              capitulos={video.chapters} poster={poster} alAbrirPestana={setTab}
            />
          ) : (
            <div className="player soon">
              {cover && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={poster} alt="" style={estiloCover} />
              )}
              <p>{es ? "Video en producción" : "Video in production"}</p>
            </div>
          )}
        </aside>
        <div className="lb stack">
          <Bloques bloques={t.blocks} ctx={{ categoria: cat.slug, tutoriales: tutorials, tab, setTab }} />
        </div>
      </div>

      {t.golden && (t.golden.title.en || t.golden.text.en) && (
        <section className="gold-rule">
          <div className="wrap">
            <p className="kicker"><Tx v={t.golden.kicker} /></p>
            <p className="big"><Tx v={t.golden.title} /></p>
            <p><Tx v={t.golden.text} /></p>
          </div>
        </section>
      )}

      <div className="wrap nx">
        {siguiente ? (
          <Link className="next cut" href={enlace(`/academy/${cat.slug}/${siguiente.slug}`)}>
            <span className="lab">{es ? "Siguiente" : "Next"}</span>
            <span className="nn"><b>{numero(i + 1)}</b><strong><Tx v={siguiente.title} /></strong><Icono n="right" s={28} /></span>
          </Link>
        ) : (
          <Link className="next cut" href={enlace(cat.checklist ? `/academy/${cat.slug}#check` : `/academy/${cat.slug}`)}>
            <span className="lab">{es ? "Siguiente" : "Next"}</span>
            <span className="nn">
              <strong>{cat.checklist ? <Tx v={cat.checklist.title} /> : es ? "Volver a la biblioteca." : "Back to the library."}</strong>
              <Icono n="right" s={28} />
            </span>
          </Link>
        )}
      </div>
    </div>
  );
}
