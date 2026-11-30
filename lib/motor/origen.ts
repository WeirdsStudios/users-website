import type { Answers } from "./questions"

/**
 * ¿Desde dónde llega la persona al Diagnóstico?
 *
 * `/analisis?desde=cotizadores-digitales` significa «leí esa solución y quiero
 * ver si me sirve». El Motor lo sabe y deja marcada la respuesta que casi
 * seguro dará, para que no tenga que adivinar qué elegir. No es una trampa:
 *
 *  - se dice en pantalla («Marcamos esto porque vienes de…»),
 *  - se puede cambiar con un toque,
 *  - nunca marca una respuesta de negocio (giro, tamaño, ingresos),
 *  - un `desde` desconocido se ignora sin ruido.
 */
export interface Origen {
  /** Cómo se nombra en pantalla: «el cotizador digital». */
  etiqueta: string
  tipo: "solution" | "project"
  /** Respuestas que se dejan marcadas. Solo preguntas del Motor. */
  prefill: Answers
}

export const ORIGENES: Record<string, Origen> = {
  // Soluciones
  "desarrollo-web": { etiqueta: "Desarrollo web", tipo: "solution", prefill: { siteDoes: ["informar"] } },
  "cotizadores-digitales": { etiqueta: "Cotizadores digitales", tipo: "solution", prefill: { siteDoes: ["cotizar"] } },
  "portales-para-clientes": {
    etiqueta: "Portales para clientes",
    tipo: "solution",
    prefill: { siteDoes: ["cuentas_clientes"] },
  },
  "software-a-medida": { etiqueta: "Software a medida", tipo: "solution", prefill: { priority: "menos-manual" } },
  "punto-de-venta-a-medida": {
    etiqueta: "Punto de venta a medida",
    tipo: "solution",
    prefill: { manualWork: ["cobros", "inventario"] },
  },
  // Casos
  "las-frescas": { etiqueta: "Las Frescas", tipo: "project", prefill: { siteDoes: ["cotizar"] } },
  framestein: { etiqueta: "Framestein", tipo: "project", prefill: { siteDoes: ["cotizar", "vender"] } },
  pitahaya: { etiqueta: "PITAHAYA", tipo: "project", prefill: { siteDoes: ["reservar", "cuentas_clientes"] } },
  llevelin: { etiqueta: "Llevelín", tipo: "project", prefill: { priority: "menos-manual" } },
}

export function resolverOrigen(raw: string | null | undefined): { slug: string; origen: Origen } | null {
  if (!raw) return null
  const slug = raw.trim().toLowerCase()
  const origen = Object.prototype.hasOwnProperty.call(ORIGENES, slug) ? ORIGENES[slug] : undefined
  return origen ? { slug, origen } : null
}

/** Ruta al Diagnóstico con el origen. Un solo lugar para no escribir la query a mano. */
export const analisisHref = (desde?: string) =>
  desde && resolverOrigen(desde) ? `/analisis?desde=${encodeURIComponent(desde)}` : "/analisis"
