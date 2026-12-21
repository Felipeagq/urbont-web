"use client";

import type { Bi } from "@/lib/academy";
import { useAcademy } from "./contexto";

/**
 * Texto del panel con un solo formato: `*palabra*` se pinta en dorado. Lo demás
 * es texto plano (React lo escapa), y la comilla recta pasa a tipográfica.
 */
export function Marcado({ children }: { children: string }) {
  const partes = children.replace(/'/g, "’").split(/\*(.+?)\*/g);
  return <>{partes.map((p, i) => (i % 2 ? <span key={i} className="g">{p}</span> : p))}</>;
}

/** Un par `{ en, es }` en el idioma activo. */
export function Tx({ v }: { v: Bi | undefined | null }) {
  const { t } = useAcademy();
  return <Marcado>{t(v)}</Marcado>;
}

/** La etiqueta «Por confirmar»: solo se ve si el panel la tiene encendida. */
export function PorConfirmar() {
  const { idioma } = useAcademy();
  return <span className="tbc">{idioma === "es" ? "Por confirmar" : "To confirm"}</span>;
}

/** Íconos de línea del diseño. */
const TRAZOS: Record<string, string> = {
  tap: '<rect x="6" y="2.500" width="9" height="19" rx="2.500"/><path d="M9.500 18.500h2M17.500 8.500c1.800 2 1.800 5 0 7M20 6.500c3 3.200 3 7.800 0 11"/>',
  route: '<circle cx="6" cy="18.500" r="2.500"/><path d="M18 11.500s-3.500-3-3.500-5.700a3.500 3.500 0 0 1 7 0c0 2.700-3.500 5.700-3.500 5.700zM8.500 18.500H15a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h2.500"/>',
  key: '<rect x="3" y="7" width="18" height="10" rx="2.500"/><path d="M7.500 12h.01M10.500 12h.01M13.500 12h.01M16.500 12h.01"/>',
  doc: '<path d="M6 3h8l4.500 4.500V21H6zM14 3v4.500h4.500M9 12h6.500M9 16h6.500"/>',
  jacket: '<path d="M8.500 3L4 5.500 3 21h18L20 5.500 15.500 3M8.500 3L12 11l3.500-8M8.500 3h7M12 11v10M15 14.500h2.500"/>',
  door: '<path d="M3 21h18M6 21V4.500A1.500 1.500 0 0 1 7.500 3h9A1.500 1.500 0 0 1 18 4.500V21M14.500 12v1.500"/>',
  shield: '<path d="M12 3l7.500 2.800v5.400c0 4.800-3.200 8.200-7.500 9.800-4.300-1.600-7.500-5-7.500-9.800V5.800z"/><path d="M8.800 12l2.300 2.300 4.200-4.400"/>',
  water: '<path d="M10 2.500h4v3.200c0 .9 2 1.600 2 3.800v10a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2v-10c0-2.200 2-2.900 2-3.800zM8 12.500h8M8 16.500h8"/>',
  tissues: '<rect x="3" y="10.500" width="18" height="9" rx="2"/><path d="M8 10.500c.5-3 2.500-3 3-6 2.500 1 4.500 3 5 6M8.500 14h7"/>',
  sanitizer: '<path d="M7 11.500a2.500 2.500 0 0 1 2.500-2.500h5a2.500 2.500 0 0 1 2.500 2.500v8a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2zM12 9V3.500M7.500 5H14M12 13.500v4M10 15.500h4"/>',
  charger: '<path d="M9 3v3.500M15 3v3.500M7 6.500h10V11a4 4 0 0 1-4 4h-2a4 4 0 0 1-4-4zM12 15v3a3 3 0 0 1-3 3H6"/>',
  umbrella: '<path d="M3 12.500a9 9 0 0 1 18 0zM12 3.500v-1M12 12.500V19a2.200 2.200 0 0 1-4.400 0"/>',
  yes: '<path d="M5 12.500l4.500 4.500L19 7.500"/>',
  no: '<path d="M6.500 6.500l11 11M17.500 6.500l-11 11"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  right: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  left: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
  down: '<path d="M12 5v14M6 13l6 6 6-6"/>',
  search: '<circle cx="10.500" cy="10.500" r="6.500"/><path d="M15.500 15.500L21 21"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2.500"/><path d="M3.500 7l8.500 6 8.500-6"/>',
  phone: '<path d="M5 3.500h3.500l1.700 4.300-2.200 1.600a12 12 0 0 0 6.600 6.600l1.600-2.200 4.300 1.700V19a2 2 0 0 1-2.200 2A17 17 0 0 1 3 5.700a2 2 0 0 1 2-2.200z"/>',
  list: '<path d="M4 6.500l1.500 1.500L8 5.500M4 13l1.500 1.500L8 12M4 19.500L5.500 21 8 18.500M11.500 7H20M11.500 13.500H20M11.500 20H20"/>',
  pdf: '<path d="M6 3h8l4.500 4.500V21H6zM14 3v4.500h4.500M9 15h6.500M9 18h4"/>',
};

export function Icono({ n, s = 24, w = 1.6 }: { n: string; s?: number; w?: number }) {
  return (
    <svg
      width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={w}
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: TRAZOS[n] ?? "" }}
    />
  );
}
