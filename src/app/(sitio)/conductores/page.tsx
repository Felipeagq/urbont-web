import type { Metadata } from "next";
import Conductores from "@/components/sitio/paginas/Conductores";

export const metadata: Metadata = {
  title: "Urbont — Drive with us",
  description: "Earn money on your schedule with a 15% commission. See how much you can make and apply to drive.",
  alternates: { canonical: "/conductores" },
};

export default function Page() {
  return <Conductores />;
}
