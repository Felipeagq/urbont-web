import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Leccion from "@/components/academy/Leccion";
import Proximamente from "@/components/academy/Proximamente";
import { leerBiblioteca, urlDeMedia } from "@/lib/academy";

type Props = { params: Promise<{ categoria: string; slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { categoria, slug } = await params;
  const r = await leerBiblioteca(categoria);
  const t = r.estado === "ok" ? r.datos.tutorials.find((x) => x.slug === slug) : undefined;
  if (r.estado !== "ok" || !t) return { title: "Academy" };
  return {
    title: t.title.en,
    description: t.phrase.en || undefined,
    alternates: { canonical: `/academy/${categoria}/${slug}` },
    openGraph: t.cover ? { images: [urlDeMedia(r.datos.mediaBase, t.cover.path)] } : undefined,
  };
}

export default async function LeccionPage({ params }: Props) {
  const { categoria, slug } = await params;
  const r = await leerBiblioteca(categoria);
  if (r.estado === "no-existe") notFound();
  if (r.estado === "error") return <Proximamente />;
  if (!r.datos.tutorials.some((t) => t.slug === slug)) notFound();
  return <Leccion datos={r.datos} slug={slug} />;
}
