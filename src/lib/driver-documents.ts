/**
 * Catálogo de documentos del conductor.
 *
 * Fuente única para el formulario de /conductor y para /api/driver/documents,
 * que antes tenían dos listas paralelas que había que mantener a mano.
 *
 * IMPORTANTE — los `key` no son libres: son los `doc_key` que ya viven en la
 * tabla `driver_documents` de Supabase, escritos por la app móvil y el backend
 * de app.urbont.com. Por eso algunos no coinciden con su etiqueta (`tncPermit`
 * se muestra como "Chauffeur License", `corpFiles` como "Corporation
 * Certificate"): renombrarlos dejaría huérfanos los documentos ya subidos.
 *
 * Sólo `businessTaxes` y `backgroundCheck` son claves nuevas, sin filas previas.
 * `defensiveDriving` existe en producción pero ya no se pide.
 */

export const DOC_CATEGORIES = [
  "Personal Identity",
  "Vehicle Documents",
  "Professional Credentials",
  "Legal & Compliance",
] as const;

export type DocCategory = (typeof DOC_CATEGORIES)[number];

export interface DocDef {
  /** `doc_key` en driver_documents. No cambiar sin migrar los datos. */
  key: string;
  label: string;
  hint: string;
  category: DocCategory;
  /** Vence: se pide la fecha al subirlo. Mismo criterio que `DOC_CATALOG` del backend. */
  expires?: boolean;
}

export const DOCS_DEF: readonly DocDef[] = [
  { key: "license",             label: "Driver's License",                   hint: "Front & back, clearly visible",              category: "Personal Identity", expires: true },
  { key: "photo",               label: "Profile Photo",                      hint: "Professional headshot, no sunglasses",       category: "Personal Identity" },
  { key: "bgCheck",             label: "Background Check Consent",           hint: "Signed authorization form",                  category: "Personal Identity" },
  { key: "registration",        label: "Vehicle Registration",               hint: "Proof of ownership, must match vehicle",     category: "Vehicle Documents", expires: true },
  { key: "insurance",           label: "Auto Insurance Identification Card", hint: "Current card, FL state minimum",             category: "Vehicle Documents", expires: true },
  { key: "commercialInsurance", label: "Commercial Auto Insurance",          hint: "Required for TNC operations in FL",          category: "Vehicle Documents", expires: true },
  { key: "inspection",          label: "Vehicle Inspection",                 hint: "Annual safety inspection certificate",       category: "Vehicle Documents", expires: true },
  { key: "airportPermit",       label: "Miami-Dade Airport Permit",          hint: "Required to pick up at MIA",                 category: "Vehicle Documents", expires: true },
  { key: "portPermit",          label: "Port of Miami Permit",               hint: "Required to pick up at PortMiami",           category: "Vehicle Documents", expires: true },
  { key: "limoPermit",          label: "Miami-Dade Limousine Sticker",       hint: "Current county limousine decal",             category: "Vehicle Documents", expires: true },
  { key: "tncPermit",           label: "Chauffeur License",                  hint: "Miami-Dade County, current",                 category: "Professional Credentials", expires: true },
  { key: "w9",                  label: "Tax Form W-9",                       hint: "Required for IRS reporting",                 category: "Legal & Compliance" },
  { key: "businessTaxes",       label: "Local Business Taxes",               hint: "Most recent business tax return",            category: "Legal & Compliance" },
  { key: "corpFiles",           label: "Corporation Certificate",            hint: "Certificate of incorporation",               category: "Legal & Compliance" },
  { key: "taxId",               label: "Corporation Tax ID",                 hint: "EIN confirmation letter from the IRS",       category: "Legal & Compliance" },
  { key: "drugTest",            label: "Drug Test Results",                  hint: "FMCSA 10-panel test, within 30 days",        category: "Legal & Compliance", expires: true },
  { key: "backgroundCheck",     label: "Background Check",                   hint: "Completed report from an approved provider", category: "Legal & Compliance", expires: true },
] as const;

const DOC_KEYS = new Set(DOCS_DEF.map((d) => d.key));

/**
 * El alta del conductor va en dos fases: primero lo esencial y, cuando un
 * administrador lo aprueba, el resto. Qué documento va en cada fase lo decide
 * el panel, así que la lista de abajo es solo el respaldo de cuando el API no
 * responde: ahí se piden todos de una vez, como antes.
 */
const API_URL = process.env.NEXT_PUBLIC_API_URL || "https://api.urbont.com";

/** Lo que responde `GET /api/chauffeur/required-docs`. */
interface DocDelServidor {
  key?: unknown;
  label?: unknown;
  category?: unknown;
  hint?: unknown;
  expires?: unknown;
  phase?: unknown;
}

const texto = (v: unknown, pordefecto = ""): string =>
  typeof v === "string" && v.trim() ? v.trim() : pordefecto;

export interface DocsDelAlta {
  /** Lo que se le pide ahora: la fase 1. */
  docs: DocDef[];
  /** Cuántos quedan para después, cuando le aprueben estos. */
  despues: number;
}

/**
 * Los documentos que se le piden a quien se da de alta hoy: los de la fase 1
 * del catálogo del panel. Devuelve `null` si el API no contesta o contesta algo
 * que no se entiende, y quien llama se queda con `DOCS_DEF`.
 */
export async function fetchDocsFase1(signal?: AbortSignal): Promise<DocsDelAlta | null> {
  try {
    const res = await fetch(`${API_URL}/api/chauffeur/required-docs`, { signal, cache: "no-store" });
    if (!res.ok) return null;
    const data = (await res.json()) as { docs?: DocDelServidor[] };
    if (!Array.isArray(data.docs) || data.docs.length === 0) return null;

    const fase1 = data.docs
      .filter((d) => Number(d.phase) !== 2)
      .map((d) => ({
        key: texto(d.key),
        label: texto(d.label, texto(d.key)),
        hint: texto(d.hint),
        // La categoría tiene que ser una de las que pinta la pantalla; si el
        // panel inventa una nueva, cae en la última en vez de desaparecer.
        category: (DOC_CATEGORIES as readonly string[]).includes(texto(d.category))
          ? (texto(d.category) as DocCategory)
          : "Legal & Compliance",
        expires: d.expires === true,
      }))
      .filter((d) => d.key);

    return fase1.length > 0 ? { docs: fase1, despues: data.docs.length - fase1.length } : null;
  } catch {
    return null;
  }
}

/** Bucket público donde ya viven los documentos existentes. */
export const DOCS_BUCKET = "chauffeur-docs";

export function isDocKey(value: unknown): value is string {
  return typeof value === "string" && DOC_KEYS.has(value);
}

export const DOC_KEY_LIST = DOCS_DEF.map((d) => d.key);

/** `YYYY-MM-DD` válido y posterior a hoy: un documento ya vencido no se acepta. */
export function isFutureDate(value: unknown): value is string {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [y, m, d] = value.split("-").map(Number);
  const date = new Date(y, m - 1, d);
  if (date.getFullYear() !== y || date.getMonth() !== m - 1 || date.getDate() !== d) return false;
  const now = new Date();
  return date > new Date(now.getFullYear(), now.getMonth(), now.getDate());
}

/** Mañana en `YYYY-MM-DD`, para el `min` de los campos de fecha. */
export function tomorrowYmd(): string {
  const t = new Date();
  t.setDate(t.getDate() + 1);
  return `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, "0")}-${String(t.getDate()).padStart(2, "0")}`;
}
