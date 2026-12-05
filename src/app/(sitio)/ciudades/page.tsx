import type { Metadata } from "next";
import Ciudades from "@/components/sitio/paginas/Ciudades";

export const metadata: Metadata = {
  title: "Urbont — Cities",
  description: "Operating in Miami and expanding. See coverage and join the waitlist.",
  alternates: { canonical: "/ciudades" },
};

export default function Page() {
  return <Ciudades />;
}
