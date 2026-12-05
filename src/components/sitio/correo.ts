/**
 * La web no tiene todavia un servicio que reciba estos formularios: se abre el
 * correo del visitante con los datos ya escritos, en vez de simular un envio.
 */
export function abrirCorreo(asunto: string, lineas: string[]) {
  const consulta = `subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(lineas.join("\n"))}`;
  window.location.href = `mailto:contact@urbont.com?${consulta}`;
}
