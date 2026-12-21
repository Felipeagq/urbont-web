import type { Metadata } from "next";
import PaginaFija from "@/components/academy/PaginaFija";
import { RIDER_HTML } from "@/components/academy/fijas/rider";
import { exigirCategoriaVisible } from "@/lib/academyFijas";

export const metadata: Metadata = {
  title: "For riders",
  description: "How to ride with Urbont: book in the app or through the valet, and what to expect at the door.",
  alternates: { canonical: "/academy/rider" },
};

export default async function Pagina() {
  await exigirCategoriaVisible("rider");
  return <PaginaFija html={RIDER_HTML} />;
}
