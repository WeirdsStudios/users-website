import { siteConfig } from "@/lib/site-config"

const WA_NUMBER = siteConfig.contact.whatsapp

const WA_MESSAGES = {
  default:  "Hola, vengo de users.mx y quiero saber más de sus servicios.",
  hero:     "Hola, vi users.mx y me interesa cotizar un proyecto para mi negocio.",
  analisis: "Hola, acabo de terminar el Análisis de Negocio en users.mx y quiero platicar los resultados.",
  actiiva:  "Hola, me interesa probar ACTIIVA y conocer cómo podría funcionar para mi negocio.",
  soporte:  "Hola, necesito ayuda con un proyecto que USERS desarrolló.",
  faq:      "Hola, tengo dudas sobre precios y planes de users.mx.",
  footer:   "Hola, quiero contactar a users.mx.",
  contacto: "Hola, vengo de users.mx. Ya sé más o menos qué necesito y quiero platicarlo.",
} as const

export type WhatsAppOrigin = keyof typeof WA_MESSAGES

/**
 * Enlace al WhatsApp comercial con un texto libre. Para mensajes armados en
 * tiempo de ejecución (resumen del diagnóstico, escalamiento del Centro). El
 * número sale siempre de `siteConfig`; no armar `wa.me` a mano en otro lado.
 */
export function getWhatsAppUrlWithText(text: string): string {
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`
}

export function getWhatsAppLink(origin: WhatsAppOrigin = "default"): string {
  return getWhatsAppUrlWithText(WA_MESSAGES[origin])
}
