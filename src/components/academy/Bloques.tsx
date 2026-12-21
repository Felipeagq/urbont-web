"use client";

/**
 * Los bloques de instrucciones de un tutorial. Cada tipo es un componente; los
 * datos vienen del panel y se pintan como texto de React (nada de HTML crudo).
 * Un bloque con un tipo que esta versión no conoce se omite: la lección sigue
 * viéndose aunque el panel sea más nuevo que la web.
 */

import Link from "next/link";
import { useState, type CSSProperties } from "react";
import { numero, urlDeMedia, type Bi, type Bloque, type Item, type Tutorial } from "@/lib/academy";
import { useAcademy } from "./contexto";
import { Icono, Marcado, PorConfirmar, Tx } from "./texto";

interface Contexto {
  categoria: string;
  tutoriales: Tutorial[];
  tab: number;
  setTab: (i: number) => void;
}

type Datos = Record<string, unknown>;
const par = (v: unknown) => v as Bi;
const lista = <T,>(v: unknown) => (Array.isArray(v) ? (v as T[]) : []);

/** «Ver: 03 Código del viaje →», solo si el tutorial enlazado existe y está publicado. */
function Ir({ item, ctx }: { item: Item; ctx: Contexto }) {
  const { enlace, t } = useAcademy();
  if (!item.link) return null;
  const i = ctx.tutoriales.findIndex((x) => x.slug === item.link);
  if (i < 0) return null;
  return (
    <Link className="go" href={enlace(`/academy/${ctx.categoria}/${item.link}`)}>
      <b>{numero(i)}</b>{t(ctx.tutoriales[i].title)}<Icono n="right" s={20} />
    </Link>
  );
}

function Foto({ d }: { d: Datos }) {
  const { mediaBase, t } = useAcademy();
  return (
    <div className="photo" style={{ aspectRatio: String(d.ratio ?? "4 / 3") }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={urlDeMedia(mediaBase, String(d.src ?? ""))} alt={t(par(d.alt))} style={{ objectPosition: String(d.pos ?? "50% 50%") }} loading="lazy" />
    </div>
  );
}

function Uniforme({ d }: { d: Datos }) {
  const { mediaBase, t } = useAcademy();
  const piezas = lista<{ text: Bi; x: number; y: number }>(d.items);
  const [activa, setActiva] = useState(0);
  return (
    <div className="two">
      <div className="photo uni">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={urlDeMedia(mediaBase, String(d.image ?? ""))} alt={t(par(d.alt))} width={760} height={1080} />
        {piezas.map((p, i) => (
          <i key={i} className={`pt${i === activa ? " on" : ""}`} style={{ "--x": `${p.x}%`, "--y": `${p.y}%` } as CSSProperties} aria-hidden="true">{i + 1}</i>
        ))}
      </div>
      <div>
        <p className="tag"><Tx v={par(d.tag)} /></p>
        <ul className="ul">
          {piezas.map((p, i) => (
            <li key={i}>
              <button type="button" className={i === activa ? "on" : undefined} onClick={() => setActiva(i)} onMouseEnter={() => setActiva(i)} onFocus={() => setActiva(i)}>
                <b aria-hidden="true">{i + 1}</b><Tx v={p.text} />
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function Pestanas({ d, ctx }: { d: Datos; ctx: Contexto }) {
  const pestanas = lista<{ title: Bi; blocks: Bloque[] }>(d.tabs);
  const mover = (i: number) => ctx.setTab((i + pestanas.length) % pestanas.length);
  return (
    <div className="tabs">
      <div className="tablist" role="tablist">
        {pestanas.map((p, i) => (
          <button
            key={i} type="button" role="tab" id={`tab-${i}`} aria-controls={`panel-${i}`}
            aria-selected={ctx.tab === i} tabIndex={ctx.tab === i ? 0 : -1} onClick={() => ctx.setTab(i)}
            onKeyDown={(e) => {
              const delta = ({ ArrowRight: 1, ArrowLeft: -1 } as Record<string, number>)[e.key];
              if (delta) { e.preventDefault(); mover(i + delta); document.getElementById(`tab-${(i + delta + pestanas.length) % pestanas.length}`)?.focus(); }
            }}
          ><Tx v={p.title} /></button>
        ))}
      </div>
      {pestanas.map((p, i) => (
        <div key={i} className="panel stack" role="tabpanel" id={`panel-${i}`} aria-labelledby={`tab-${i}`} hidden={ctx.tab !== i}>
          <h2 className="bh"><Tx v={p.title} /></h2>
          <Bloques bloques={p.blocks} ctx={ctx} />
        </div>
      ))}
    </div>
  );
}

function Uno({ b, ctx }: { b: Bloque; ctx: Contexto }) {
  const { idioma, t } = useAcademy();
  const d = b as Datos;
  const items = lista<Item>(d.items);
  const marca = (it: Item) => (it.tbc ? <PorConfirmar /> : null);

  switch (b.type) {
    case "head": return <h2 className="bh" id={d.id ? String(d.id) : undefined}><Tx v={par(d.text)} /></h2>;
    case "label": return <p className="lab"><Tx v={par(d.text)} /></p>;
    case "text": return <p className="lead"><Tx v={par(d.text)} /></p>;
    case "list": {
      const m = String(d.mark ?? "dia");
      return (
        <ul className={`li ${m === "dia" ? "dia" : m === "no" ? "no" : ""}`}>
          {items.map((it, i) => (
            <li key={i}>{m !== "dia" && <Icono n={m} />}<span><Tx v={it.text} />{marca(it)}</span></li>
          ))}
        </ul>
      );
    }
    case "steps":
      return (
        <ol className="steps">
          {items.map((it, i) => <li key={i}><div><p><Tx v={it.text} />{marca(it)}</p><Ir item={it} ctx={ctx} /></div></li>)}
        </ol>
      );
    case "timeline":
      return (
        <ol className="tl">
          {items.map((it, i) => <li key={i}><b aria-hidden="true">{i + 1}</b><div><p><Tx v={it.text} />{marca(it)}</p><Ir item={it} ctx={ctx} /></div></li>)}
        </ol>
      );
    case "rule": {
      // Cada frase del texto en su propia línea, como en el diseño.
      const frases = t(par(d.text)).split(/\. (?=\S)/);
      return (
        <div className="rule">
          <p className="kicker">{idioma === "es" ? "Regla" : "Rule"}</p>
          <p className="big">{frases.map((f, i) => <span key={i}>{i > 0 && " "}<Marcado>{i < frases.length - 1 ? `${f}.` : f}</Marcado></span>)}</p>
        </div>
      );
    }
    case "note": return <div className="tip"><p><Tx v={par(d.text)} /></p></div>;
    case "box":
      return <div className="tip"><h2 className="bt"><Tx v={par(d.title)} />{d.tbc ? <PorConfirmar /> : null}</h2><p><Tx v={par(d.text)} /></p></div>;
    case "quote":
      return <figure className="quote"><blockquote className="big"><Tx v={par(d.quote)} /></blockquote><p className="muted"><Tx v={par(d.text)} /></p></figure>;
    case "points":
      return (
        <ul className="trio duo2">
          {lista<{ title: Bi; text: Bi }>(d.items).map((p, i) => <li key={i}><h3><Tx v={p.title} /></h3><p className="muted"><Tx v={p.text} /></p></li>)}
        </ul>
      );
    case "photo": return <Foto d={d} />;
    case "split":
      return (
        <div className={`two start split${d.after ? " after" : ""}`}>
          <Foto d={d} />
          <div className="stack"><Bloques bloques={lista<Bloque>(d.blocks)} ctx={ctx} /></div>
        </div>
      );
    case "kit":
      return (
        <ul className="kit">
          {lista<{ icon: string; text: Bi }>(d.items).map((k, i) => <li key={i}><span className="ci"><Icono n={k.icon} s={28} w={1.4} /></span><span><Tx v={k.text} /></span></li>)}
        </ul>
      );
    case "uniform": return <Uniforme d={d} />;
    case "docs":
      return (
        <div className="faq docs">
          {lista<{ title: Bi; body: Bi; tbc?: boolean }>(d.items).map((x, i) => (
            <details key={i}>
              <summary><span><Tx v={x.title} />{x.tbc ? <PorConfirmar /> : null}</span><Icono n="plus" /></summary>
              <p><Tx v={t(x.body) ? x.body : par(d.pending)} /></p>
            </details>
          ))}
        </div>
      );
    case "tabs": return <Pestanas d={d} ctx={ctx} />;
    default: return null;
  }
}

export default function Bloques({ bloques, ctx }: { bloques: Bloque[]; ctx: Contexto }) {
  return <>{bloques.map((b, i) => <Uno key={i} b={b} ctx={ctx} />)}</>;
}

export type { Contexto as ContextoDeBloques };
