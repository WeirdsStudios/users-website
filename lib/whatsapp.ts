import { siteConfig } from "@/lib/site-config"

const WA_NUMBER = siteConfig.contact.whatsapp

const WA_MESSAGES = {
  default:  "Hola, vengo de users.mx y quiero saber más de sus servicios.",
  hero:     "Hola, vi users.mx y me interesa cotizar un proyecto para mi negocio.",
  analisis: "Hola, acabo de terminar el Análisis de Negocio en users.mx y quiero platicar los resultados.",
  soporte:  "Hola, necesito ayuda con un proyecto que USERS desarrolló.",
  faq:      "Hola, tengo dudas sobre precios y planes de users.mx.",
  footer:   "Hola, quiero contactar a users.mx.",
  contacto: "Hola, vengo de users.mx. Ya sé más o menos qué necesito y quiero platicarlo.",
  consultoria: "Hola, quiero reservar una sesión de consultoría.",
  /** /consultoria: hero y cierre (COPY_DECK_V2 §5). */
  consultoriaPagina: "Hola, vi la consultoría en users.mx y quiero reservar una sesión.",
} as const

export type WhatsAppOrigin = keyof typeof WA_MESSAGES

function linkConTexto(msg: string): string {
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`
}

/** Mensaje propio de una página (p. ej. cada solución, plan V1 fase 3). */
export function getWhatsAppLinkTexto(msg: string): string {
  return linkConTexto(msg)
}

export function getWhatsAppLink(origin: WhatsAppOrigin = "default"): string {
  return linkConTexto(WA_MESSAGES[origin])
}

/**
 * Reservar un servicio de consultoría concreto (C5):
 * «Hola, vi la consultoría en users.mx y quiero reservar «Plan de marketing a 90 días».»
 */
export function getWhatsAppLinkServicio(nombre: string): string {
  return linkConTexto(`Hola, vi la consultoría en users.mx y quiero reservar «${nombre}».`)
}

/**
 * Mensaje de WhatsApp según la página desde la que se escribe.
 *
 * Quien responde sabe de dónde viene la persona sin preguntárselo, y la
 * persona no tiene que explicar de nuevo qué estaba viendo. Se incluye la
 * ruta (`users.mx/soluciones/…`) en vez de un nombre: es exacto y no obliga a
 * cargar los datos de soluciones y casos en el navegador. Sin datos personales.
 */
export function mensajeParaRuta(pathname: string | null | undefined): string {
  const p = (pathname ?? "/").split("?")[0].replace(/\/+$/, "") || "/"
  const url = `users.mx${p}`
  if (p === "/") return WA_MESSAGES.hero
  if (p === "/contacto") return WA_MESSAGES.contacto
  if (p === "/consultoria") return WA_MESSAGES.consultoriaPagina
  if (p === "/soluciones")
    return "Hola, estoy viendo las soluciones de users.mx y quiero saber cuál le conviene a mi negocio."
  if (p.startsWith("/soluciones/")) return `Hola, vi ${url} y quiero platicar mi proyecto.`
  if (p === "/proyectos") return "Hola, vi los proyectos de users.mx y quiero algo parecido para mi negocio."
  if (p.startsWith("/proyectos/")) return `Hola, vi el caso ${url} y quiero algo parecido para mi negocio.`
  if (p === "/nosotros") return "Hola, vi quiénes son en users.mx y quiero platicar mi proyecto."
  if (p === "/blog") return "Hola, leí el blog de users.mx y quiero platicar mi caso."
  if (p.startsWith("/blog/")) return `Hola, leí ${url} y quiero platicar mi caso.`
  if (p === "/calculadora")
    return "Hola, usé la calculadora de users.mx y quiero platicar cómo quitar trabajo a mano de mi negocio."
  return WA_MESSAGES.default
}

/** Llamada de 15 minutos, cuando no hay agenda en línea: se pide por WhatsApp. */
export function getWhatsAppLlamada(): string {
  return linkConTexto(
    "Hola, vengo de users.mx y quiero agendar una llamada de 15 minutos para ver si pueden ayudarme."
  )
}
