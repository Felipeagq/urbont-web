import type { Metadata } from "next";
import Ayuda from "@/components/sitio/paginas/Ayuda";

export const metadata: Metadata = {
  title: "Urbont — Help center",
  description: "Frequently asked questions for passengers and drivers.",
  alternates: { canonical: "/ayuda" },
};

export default function Page() {
  return <Ayuda />;
}
