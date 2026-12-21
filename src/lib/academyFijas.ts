import { notFound } from "next/navigation";
import { leerInicio } from "@/lib/academy";

/**
 * Las páginas fijas (Valet, Pasajero) siguen el interruptor del panel: si su tarjeta está
 * oculta, la dirección da 404. Si la API no responde se muestran igual (fallar abierto: es
 * contenido estático y no depende de la base de datos).
 */
export async function exigirCategoriaVisible(slug: string): Promise<void> {
  const inicio = await leerInicio();
  if (inicio.estado === "ok" && !inicio.datos.categories.some((c) => c.slug === slug)) notFound();
}
