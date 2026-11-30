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
