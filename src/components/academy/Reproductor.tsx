"use client";

/**
 * El reproductor de un tutorial: video propio con capítulos (que saltan a un
 * segundo y a una pestaña o título) y subtítulos que siguen al video.
 *
 * Saltar a un segundo exige que el servidor acepte peticiones parciales. Si no
 * las acepta, se descarga el archivo entero una vez para poder moverse.
 */

import { useCallback, useEffect, useRef, useState } from "react";
import { urlDeMedia, type Bi, type Capitulo, type VideoDeTutorial } from "@/lib/academy";
import { useAcademy } from "./contexto";
import { prefiereCalma } from "./hooks";
import { Icono, Marcado, PorConfirmar, Tx } from "./texto";

interface Props {
  titulo: Bi;
  tbc: boolean;
  inicio: number;
  en: VideoDeTutorial | null;
  es: VideoDeTutorial | null;
  capitulos: Capitulo[];
  poster: string;
  alAbrirPestana: (i: number) => void;
}

const PLAY = (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M7 4.500v15c0 .8.9 1.300 1.600.9l11.400-7.500c.6-.4.6-1.400 0-1.800L8.600 3.600C7.900 3.200 7 3.700 7 4.500z" />
  </svg>
);

export default function Reproductor({ titulo, tbc, inicio, en, es, capitulos, poster, alAbrirPestana }: Props) {
  const { idioma, mediaBase, t } = useAcademy();
  const es_ = idioma === "es";
  const video = useRef<HTMLVideoElement>(null);
  const caja = useRef<HTMLDivElement>(null);
  const descargado = useRef(false);
  const [empezo, setEmpezo] = useState(false);
  const [actual, setActual] = useState(-1);
  const [linea, setLinea] = useState("");

  // El video del idioma activo; sin él, el otro.
  const fuente = (idioma === "es" && es ? es : en ?? es) as VideoDeTutorial;
  const url = urlDeMedia(mediaBase, fuente.src);
  const urlActual = useRef(url);

  const reproducir = useCallback(() => {
    setEmpezo(true);
    const v = video.current;
    if (!v) return;
    v.controls = true;
    v.play()?.catch(() => { /* el navegador pidió un toque */ });
  }, []);

  const saltar = useCallback((seg: number) => {
    const v = video.current;
    if (!v) return;
    const ir = () => { v.currentTime = seg; reproducir(); };
    const listo = () => {
      if (descargado.current || (v.seekable.length && v.seekable.end(v.seekable.length - 1) >= seg)) return ir();
      // Servidor sin peticiones parciales: se carga el archivo completo para poder saltar.
      descargado.current = true;
      const fuenteActual = urlActual.current;
      v.removeAttribute("src");
      v.load();
      fetch(fuenteActual, { cache: "no-store" })
        .then((r) => r.blob())
        .then((b) => { v.src = URL.createObjectURL(b); v.addEventListener("loadedmetadata", ir, { once: true }); })
        .catch(() => { v.src = fuenteActual; reproducir(); });
    };
    if (v.readyState > 0) listo();
    else { v.addEventListener("loadedmetadata", listo, { once: true }); v.load(); }
  }, [reproducir]);

  // Cambio de idioma con otro archivo: sigue en el mismo segundo.
  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (urlActual.current === url && v.getAttribute("src")) return;
    const seg = v.currentTime;
    const sonaba = !v.paused;
    urlActual.current = url;
    descargado.current = false;
    v.src = url;
    if (seg > 0) v.addEventListener("loadedmetadata", () => { v.currentTime = seg; if (sonaba) reproducir(); }, { once: true });
  }, [url, reproducir]);

  const sincronizar = useCallback(() => {
    const v = video.current;
    if (!v) return;
    const seg = v.currentTime;
    let c = -1;
    capitulos.forEach((cap, i) => { if (seg >= cap.t - 0.05) c = i; });
    setActual(empezo ? c : -1);
    let texto = "";
    if (empezo) fuente.captions.forEach(([desde, frase]) => { if (seg >= desde) texto = frase; });
    setLinea(texto);
  }, [capitulos, empezo, fuente]);

  useEffect(() => { sincronizar(); }, [sincronizar, idioma]);

  const mostrar = () => {
    if (!window.matchMedia("(min-width:1024px)").matches) caja.current?.scrollIntoView({ block: "center", behavior: prefiereCalma() ? "auto" : "smooth" });
  };

  return (
    <>
      <h2 className="vt"><Tx v={titulo} />{tbc ? <PorConfirmar /> : null}</h2>
      <div className={`player${empezo ? " started" : ""}`} ref={caja}>
        {/* El src se pone desde el efecto: así un cambio de idioma conserva el segundo en que iba. */}
        <video ref={video} id="video" playsInline preload="metadata" poster={poster} onTimeUpdate={sincronizar} />
        <button className="pp" type="button" aria-label={es_ ? "Reproducir el video" : "Play the video"} onClick={() => (inicio ? saltar(inicio) : reproducir())}>
          <span>{PLAY}</span>
        </button>
      </div>
      <p className="cap">{linea && <Marcado>{linea}</Marcado>}</p>
      {capitulos.length > 0 && (
        <ol className="chs">
          {capitulos.map((c, i) => {
            const destino = c.tab !== undefined ? `panel-${c.tab}` : c.to;
            return (
              <li key={i}>
                <button
                  className={`ch${i === actual ? " on" : ""}`} type="button" aria-current={i === actual ? "true" : undefined}
                  onClick={() => { saltar(c.t); if (c.tab !== undefined) alAbrirPestana(c.tab); mostrar(); }}
                >
                  <b>{c.label}</b><span>{t(c.title)}</span>
                </button>
                {destino && (
                  <a
                    className="jump" href={`#${destino}`} aria-label={`${t(c.title)}: ${es_ ? "leer" : "read"}`}
                    onClick={(e) => {
                      if (c.tab === undefined) return;
                      e.preventDefault();
                      alAbrirPestana(c.tab);
                      document.getElementById("tab-0")?.closest(".tabs")?.scrollIntoView({ behavior: prefiereCalma() ? "auto" : "smooth" });
                    }}
                  ><Icono n="down" /></a>
                )}
              </li>
            );
          })}
        </ol>
      )}
    </>
  );
}
