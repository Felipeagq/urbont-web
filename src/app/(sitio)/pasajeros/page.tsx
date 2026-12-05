import type { Metadata } from "next";
import Pasajeros from "@/components/sitio/paginas/Pasajeros";

export const metadata: Metadata = {
  title: "Urbont — Passengers",
  description: "Safe, fast rides at fair prices: see the fare before you confirm and track your driver live.",
  alternates: { canonical: "/pasajeros" },
};

export default function Page() {
  return <Pasajeros />;
}
