import Inicio from "@/components/academy/Inicio";
import Proximamente from "@/components/academy/Proximamente";
import { leerInicio } from "@/lib/academy";

export default async function AcademyPage() {
  const inicio = await leerInicio();
  if (inicio.estado !== "ok" || inicio.datos.categories.length === 0) return <Proximamente />;
  return <Inicio categorias={inicio.datos.categories} />;
}
