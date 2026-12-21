import type { Metadata } from "next";
import PaginaFija from "@/components/academy/PaginaFija";
import { VALET_HTML } from "@/components/academy/fijas/valet";
import { exigirCategoriaVisible } from "@/lib/academyFijas";

export const metadata: Metadata = {
  title: "For valets & front desk",
  description: "Request a chauffeur for your guests. Five steps, from the ID check to the 4-digit code.",
  alternates: { canonical: "/academy/valet" },
};

export default async function Pagina() {
  await exigirCategoriaVisible("valet");
  return <PaginaFija html={VALET_HTML} />;
}
