import type { Metadata } from "next";
import Registro from "@/components/sitio/paginas/Registro";

export const metadata: Metadata = {
  title: "Urbont — Sign up",
  description: "Sign up as a passenger, driver, Valet Front Desk or business.",
  alternates: { canonical: "/registro" },
};

export default function Page() {
  return <Registro />;
}
