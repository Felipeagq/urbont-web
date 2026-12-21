import type { Metadata, Viewport } from "next";
import { Poppins, Sora } from "next/font/google";
import AcademyShell from "@/components/academy/AcademyShell";
import { AJUSTES_POR_DEFECTO, leerInicio } from "@/lib/academy";

// Tipografías del diseño de Academy, servidas desde el propio sitio.
const sora = Sora({ subsets: ["latin"], weight: ["600"], variable: "--font-academy-h", display: "swap" });
const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-academy-b", display: "swap" });

const DESCRIPCION = "Short guides to deliver, or enjoy, the Urbont experience. Training and resources for valets, chauffeurs and riders.";
// Imagen propia de Academy para las vistas previas de enlaces; si no, heredaría la del sitio raíz.
const IMAGEN_SOCIAL = { url: "/academy/academy-og.jpg", width: 1200, height: 630, alt: "Urbont Academy — Every arrival starts here" };

export const metadata: Metadata = {
  title: { default: "Urbont Academy", template: "%s · Urbont Academy" },
  description: DESCRIPCION,
  alternates: { canonical: "/academy" },
  icons: { icon: "/academy/urbont_favicon-32.png", apple: "/academy/urbont_apple-touch-icon.png" },
  openGraph: { type: "website", url: "/academy", siteName: "Urbont", title: "Urbont Academy", description: DESCRIPCION, images: [IMAGEN_SOCIAL], locale: "en_US" },
  twitter: { card: "summary_large_image", site: "@urbontapp", title: "Urbont Academy", description: DESCRIPCION, images: [{ url: IMAGEN_SOCIAL.url, alt: IMAGEN_SOCIAL.alt }] },
};

export const viewport: Viewport = { themeColor: "#0a2238" };

/**
 * Academy tiene su propio marco (encabezado, idioma, pie): también se abre dentro de la app,
 * y por eso vive fuera del marco del sitio. Si la API no responde, el marco sale con los
 * ajustes de fábrica y cada página dice «Próximamente».
 */
export default async function AcademyLayout({ children }: { children: React.ReactNode }) {
  const inicio = await leerInicio();
  const ajustes = inicio.estado === "ok" ? inicio.datos.settings : AJUSTES_POR_DEFECTO;
  const mediaBase = inicio.estado === "ok" ? inicio.datos.mediaBase : "";
  return (
    <div className={`${sora.variable} ${poppins.variable}`}>
      <AcademyShell ajustes={ajustes} mediaBase={mediaBase}>{children}</AcademyShell>
    </div>
  );
}
