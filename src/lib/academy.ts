/**
 * Academy en la web: tipos de lo que publica la API y la lectura desde el servidor.
 *
 * Todo texto llega como un par `{ en, es }`. El español puede venir vacío: se
 * muestra entonces el inglés. Las imágenes y los videos llegan como una ruta
 * dentro del bucket; `mediaBase` + «/» + ruta es la dirección pública.
 */

export type Idioma = "en" | "es";
export interface Bi { en: string; es: string }
export interface Imagen { path: string; pos: string; zoom?: number }
export interface Item { text: Bi; tbc?: boolean; link?: string }
export type Bloque = { type: string } & Record<string, unknown>;

export interface Ajustes {
  home: { kicker: Bi; title: Bi; subtitle: Bi; motto: Bi; image: Imagen | null };
  help: { email: string; phone: string; appStoreUrl: string; playStoreUrl: string };
  showReviewTags: boolean;
}

export interface CategoriaInicio {
  slug: string; kind: "library" | "fixed";
  name: Bi; tagline: Bi; cardImage: Imagen | null;
}

export interface CategoriaCompleta extends CategoriaInicio {
  heroKicker: Bi; heroTitle: Bi; heroSub: Bi; heroImage: Imagen | null;
  checklist: { title: Bi; items: Bi[]; done?: Bi } | null;
  resources: Array<{ title: Bi; file: Bi }>;
}

export interface Capitulo { t: number; label: string; title: Bi; tab?: number; to?: string }
export interface VideoDeTutorial { src: string; captions: Array<[number, string]> }

export interface Tutorial {
  slug: string; title: Bi; phrase: Bi; icon: string; cover: Imagen | null;
  video: { title: Bi; start: number; tbc: boolean; en: VideoDeTutorial | null; es: VideoDeTutorial | null; chapters: Capitulo[] } | null;
  blocks: Bloque[];
  golden: { kicker: Bi; title: Bi; text: Bi } | null;
  updated: string;
}

export interface InicioAcademy { mediaBase: string; settings: Ajustes; categories: CategoriaInicio[] }
export interface BibliotecaAcademy {
  mediaBase: string; settings: Ajustes; category: CategoriaCompleta; tutorials: Tutorial[];
}

export const AJUSTES_POR_DEFECTO: Ajustes = {
  home: {
    kicker: { en: "Urbont Academy", es: "Urbont Academy" },
    title: { en: "Every arrival starts *here.*", es: "Cada llegada empieza *aquí.*" },
    subtitle: {
      en: "Short guides to deliver, or enjoy, the Urbont experience.",
      es: "Guías cortas para ofrecer, o disfrutar, la experiencia Urbont.",
    },
    motto: { en: "Welcomed, not *picked up.*", es: "" },
    image: null,
  },
  help: {
    email: "support@urbont.com",
    phone: "+1 561 663 2691",
    appStoreUrl: "https://download.urbont.com",
    playStoreUrl: "https://download.urbont.com",
  },
  showReviewTags: false,
};

// ── Lectura desde el servidor ───────────────────────────────────────────────

// Sin barras finales: en Amplify la variable puede venir como "https://api.urbont.com/" y
// la doble barra ("//api/academy") da 404 en el API.
const API_URL = (process.env.NEXT_PUBLIC_API_URL || "https://api.urbont.com").replace(/\/+$/, "");

export type Lectura<T> =
  | { estado: "ok"; datos: T }
  | { estado: "no-existe" }
  | { estado: "error" };

/**
 * Pide a la API y guarda la respuesta cinco minutos. Una API caída no rompe la
 * página: devuelve `error` y se muestra «Próximamente». Un 404 es distinto: la
 * categoría no existe o está oculta.
 */
async function leer<T>(ruta: string): Promise<Lectura<T>> {
  try {
    const r = await fetch(`${API_URL}/api/academy${ruta}`, { next: { revalidate: 300 } });
    if (r.status === 404) return { estado: "no-existe" };
    if (!r.ok) return { estado: "error" };
    return { estado: "ok", datos: (await r.json()) as T };
  } catch {
    return { estado: "error" };
  }
}

export const leerInicio = () => leer<InicioAcademy>("");
export const leerBiblioteca = (categoria: string) => leer<BibliotecaAcademy>(`/${encodeURIComponent(categoria)}`);

// ── Utilidades ──────────────────────────────────────────────────────────────

/** El texto en el idioma pedido; si falta, el inglés. */
export function texto(par: Bi | undefined | null, idioma: Idioma): string {
  if (!par) return "";
  return (idioma === "es" && par.es ? par.es : par.en) ?? "";
}

export function urlDeMedia(base: string, ruta: string): string {
  return ruta ? `${base.replace(/\/$/, "")}/${ruta.replace(/^\//, "")}` : "";
}

/** Una etiqueta de teléfono para `tel:`. */
export function telefonoParaEnlace(tel: string): string {
  return tel.replace(/[^\d+]/g, "");
}

/** El número que se muestra delante de cada tutorial: «01», «02»… */
export function numero(i: number): string {
  return String(i + 1).padStart(2, "0");
}

/** Lo que cada tutorial «sabe decir» en un idioma, para el buscador: todos sus textos visibles. */
export function textosDeBusqueda(valor: unknown, idioma: Idioma, salida: string[] = []): string[] {
  if (Array.isArray(valor)) {
    valor.forEach((v) => textosDeBusqueda(v, idioma, salida));
  } else if (valor && typeof valor === "object") {
    const o = valor as Record<string, unknown>;
    if (typeof o.en === "string" && "es" in o) {
      const t = texto(o as unknown as Bi, idioma);
      if (t) salida.push(t);
    } else {
      Object.values(o).forEach((v) => textosDeBusqueda(v, idioma, salida));
    }
  }
  return salida;
}

/** Sin tildes ni mayúsculas, con la comilla tipográfica normalizada. */
export function plano(s: string): string {
  return s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[’']/g, "'");
}

/** «Hoy», «dic 2026» según el idioma. */
export function fechaDeActualizacion(iso: string, idioma: Idioma): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return new Intl.DateTimeFormat(idioma === "es" ? "es" : "en", { month: "short", year: "numeric" }).format(d).replace(".", "");
}
