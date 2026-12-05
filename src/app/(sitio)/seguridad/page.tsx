import type { Metadata } from "next";
import Seguridad from "@/components/sitio/paginas/Seguridad";

export const metadata: Metadata = {
  title: "Urbont — Safety",
  description: "Verified drivers, emergency button, live tracking and 24/7 support.",
  alternates: { canonical: "/seguridad" },
};

export default function Page() {
  return <Seguridad />;
}
