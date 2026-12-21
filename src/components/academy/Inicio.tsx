"use client";

import Link from "next/link";
import { useRef, type CSSProperties } from "react";
import { urlDeMedia, type CategoriaInicio } from "@/lib/academy";
import { useAcademy } from "./contexto";
import { useAparicion } from "./hooks";
import { Icono, Tx } from "./texto";

/** Las categorías con página propia en el código; el resto de las «fijas» no tiene a dónde llevar. */
const PAGINAS_FIJAS = new Set(["valet", "rider"]);

const pos = (p: string | undefined) => ({ "--pos": p ?? "50% 50%" }) as CSSProperties;

export default function Inicio({ categorias }: { categorias: CategoriaInicio[] }) {
  const { ajustes, mediaBase, enlace, idioma } = useAcademy();
  const raiz = useRef<HTMLDivElement>(null);
  useAparicion(raiz, categorias.length);
  const { home } = ajustes;
  const visibles = categorias.filter((c) => c.kind === "library" || PAGINAS_FIJAS.has(c.slug));

  return (
    <div ref={raiz}>
      <section className="hero home-hero">
        {home.image && (
          <div className="pic">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={urlDeMedia(mediaBase, home.image.path)} alt="" style={pos(home.image.pos)} fetchPriority="high" />
          </div>
        )}
        <div className="wrap txt">
          <p className="kicker"><Tx v={home.kicker} /></p>
          <h1><Tx v={home.title} /></h1>
          <p className="sub"><Tx v={home.subtitle} /></p>
        </div>
      </section>

      <section className="who">
        <div className="wrap">
          <h2>{idioma === "es" ? "¿Quién eres hoy?" : "Who are you today?"}</h2>
          <div className="cards">
            {visibles.map((c) => (
              <Link key={c.slug} className="card fade" href={enlace(`/academy/${c.slug}`)}>
                {c.cardImage && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={urlDeMedia(mediaBase, c.cardImage.path)} alt="" style={pos(c.cardImage.pos)} />
                )}
                <div><h3><Tx v={c.name} /></h3><p><Tx v={c.tagline} /></p></div>
                <Icono n="right" s={28} />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="motto cut" style={{ "--after": "var(--navy-2)" } as CSSProperties}>
        <div className="wrap">
          <p className="big fade" style={{ maxWidth: "12ch" }}><Tx v={home.motto} /></p>
        </div>
      </section>
    </div>
  );
}
