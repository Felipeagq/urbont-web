import type { Metadata } from "next";
import Empresas from "@/components/sitio/paginas/Empresas";

export const metadata: Metadata = {
  title: "Urbont — Business and Valet",
  description: "Mobility solutions for your company: Urbont Business and Valet Front Desk.",
  alternates: { canonical: "/empresas" },
};

export default function Page() {
  return <Empresas />;
}
