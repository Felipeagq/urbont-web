import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Biblioteca from "@/components/academy/Biblioteca";
import Proximamente from "@/components/academy/Proximamente";
import { leerBiblioteca } from "@/lib/academy";

type Props = { params: Promise<{ categoria: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { categoria } = await params;
  const r = await leerBiblioteca(categoria);
  if (r.estado !== "ok") return { title: "Academy" };
  const c = r.datos.category;
  return {
    title: c.name.en,
    description: c.heroSub.en || c.tagline.en || undefined,
    alternates: { canonical: `/academy/${categoria}` },
  };
}

export default async function BibliotecaPage({ params }: Props) {
  const { categoria } = await params;
  const r = await leerBiblioteca(categoria);
  if (r.estado === "no-existe") notFound();
  if (r.estado === "error") return <Proximamente />;
  return <Biblioteca datos={r.datos} />;
}
