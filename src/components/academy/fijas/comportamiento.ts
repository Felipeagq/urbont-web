/**
 * El comportamiento de las páginas fijas (Valet y Pasajero), portado de `academy.js`
 * del diseño original: cambio de idioma sobre el texto estático, aparición suave, índice
 * lateral, teléfono con zonas resaltadas y listas de verificación.
 *
 * Todo trabaja solo dentro de `raiz` y se deshace con `destruir()`, para que al salir
 * de la página no quede nada escuchando.
 */

export type Idioma = "en" | "es";

/** Zona de la pantalla del teléfono que se marca en cada paso (% del alto): [arriba, alto]. */
const ZONAS: Array<[number, number]> = [[7.6, 8.8], [17, 17], [33.5, 18.5], [63, 10.5], [87.5, 9.5]];

interface Original { html?: string; label?: string | null; alt?: string | null; href?: string | null; placeholder?: string | null }

export function activarPaginaFija(raiz: HTMLElement, idiomaInicial: Idioma) {
  const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = raiz) => r.querySelector<T>(s);
  const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = raiz) => Array.from(r.querySelectorAll<T>(s));
  const calma = window.matchMedia("(prefers-reduced-motion:reduce)").matches;
  const ancha = window.matchMedia("(min-width:1024px)");
  const limpiezas: Array<() => void> = [];
  const escuchar = (el: EventTarget, tipo: string, f: EventListener, opts?: AddEventListenerOptions) => {
    el.addEventListener(tipo, f, opts);
    limpiezas.push(() => el.removeEventListener(tipo, f, opts));
  };

  // ── Idioma: el texto en inglés es el del HTML; el español está en data-es ──
  const originales = new Map<Element, Original>();
  const conEs = $$("[data-es],[data-es-label],[data-es-alt],[data-es-href],[data-es-placeholder]");
  conEs.forEach((e) => originales.set(e, {
    html: e.hasAttribute("data-es") ? e.innerHTML : undefined,
    label: e.getAttribute("aria-label"), alt: e.getAttribute("alt"), href: e.getAttribute("href"), placeholder: e.getAttribute("placeholder"),
  }));
  function aplicarIdioma(l: Idioma) {
    const es = l === "es";
    conEs.forEach((e) => {
      const o = originales.get(e)!;
      if (o.html !== undefined) e.innerHTML = es ? e.getAttribute("data-es")! : o.html;
      const pares: Array<[string, string, string | null | undefined]> = [
        ["data-es-label", "aria-label", o.label], ["data-es-alt", "alt", o.alt], ["data-es-href", "href", o.href], ["data-es-placeholder", "placeholder", o.placeholder],
      ];
      pares.forEach(([origen, atributo, original]) => {
        if (!e.hasAttribute(origen)) return;
        const valor = es ? e.getAttribute(origen) : original;
        if (valor === null || valor === undefined) e.removeAttribute(atributo); else e.setAttribute(atributo, valor);
      });
    });
  }
  aplicarIdioma(idiomaInicial);

  // ── Aparición suave ──
  if ("IntersectionObserver" in window && !calma) {
    const obs = new IntersectionObserver((entradas) => {
      entradas.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); obs.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -6% 0px" });
    $$(".fade").forEach((e) => obs.observe(e));
    limpiezas.push(() => obs.disconnect());
  } else $$(".fade").forEach((e) => e.classList.add("in"));

  // ── Lo que depende del scroll: índice lateral y teléfono ──
  const idx = $(".idx");
  const enlaces = idx ? $$<HTMLAnchorElement>("a", idx) : [];
  const secciones = enlaces.map((a) => $(a.getAttribute("href") ?? ""));
  const rs = $(".rs");
  const pasos = rs ? $$("li", rs) : [];
  const puntos = $$(".dots i");
  const resaltado = $(".hl");
  let actual = -1;
  let paso = -1;

  const cercano = (lista: HTMLElement[], f: (e: HTMLElement) => number) => {
    let mejor = 0; let min = 1e9;
    lista.forEach((e, i) => { const d = Math.abs(f(e)); if (d < min) { min = d; mejor = i; } });
    return mejor;
  };

  function alDesplazar() {
    const H = window.innerHeight;
    if (secciones.length && idx) {
      let k = 0;
      secciones.forEach((s, i) => { if (s && s.getBoundingClientRect().top <= H * 0.38) k = i; });
      if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) k = secciones.length - 1;
      if (k !== actual) {
        actual = k;
        enlaces.forEach((a, i) => { if (i === k) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current"); });
        const ul = $("ul", idx);
        const a = enlaces[k];
        if (ul && !ancha.matches) ul.scrollTo({ left: a.offsetLeft - (ul.clientWidth - a.offsetWidth) / 2, behavior: calma ? "auto" : "smooth" });
      }
    }
    if (rs && resaltado) {
      let n = ancha.matches
        ? cercano(pasos, (e) => { const r = e.getBoundingClientRect(); return r.top + r.height / 2 - H / 2; })
        : cercano(pasos, (e) => { const r = e.getBoundingClientRect(); return r.left + r.width / 2 - window.innerWidth / 2; });
      if (!ancha.matches && rs.scrollLeft < 8) n = 0;
      if (!ancha.matches && rs.scrollLeft > rs.scrollWidth - rs.clientWidth - 8) n = pasos.length - 1;
      if (n !== paso) {
        paso = n;
        [pasos, puntos].forEach((L) => L.forEach((e, i) => e.classList.toggle("on", i === n)));
        resaltado.style.setProperty("--t", `${ZONAS[n][0]}%`);
        resaltado.style.setProperty("--hh", `${ZONAS[n][1]}%`);
      }
    }
  }
  let pendiente = false;
  const pedir = () => { if (!pendiente) { pendiente = true; requestAnimationFrame(() => { pendiente = false; alDesplazar(); }); } };
  escuchar(window, "scroll", pedir, { passive: true });
  escuchar(window, "resize", () => { paso = actual = -1; pedir(); });
  if (rs) escuchar(rs, "scroll", pedir, { passive: true });
  pasos.forEach((li) => escuchar(li, "click", () => { if (!ancha.matches) li.scrollIntoView({ inline: "center", block: "nearest", behavior: calma ? "auto" : "smooth" }); }));
  alDesplazar();

  // ── Listas de verificación ──
  $$(".check").forEach((c) => {
    const cajas = $$<HTMLInputElement>("input", c);
    const actualizar = () => {
      const n = cajas.filter((b) => b.checked).length;
      c.style.setProperty("--p", String(n / cajas.length));
      c.classList.toggle("done", n === cajas.length);
    };
    cajas.forEach((b) => { b.checked = false; escuchar(b, "change", actualizar); });
    const otraVez = $(".again", c);
    if (otraVez) escuchar(otraVez, "click", () => { cajas.forEach((b) => { b.checked = false; }); actualizar(); cajas[0]?.focus({ preventScroll: true }); });
  });

  return { aplicarIdioma, destruir: () => limpiezas.forEach((f) => f()) };
}
