import { getEntry } from "@/lib/knowledge-base"
import { siteConfig, priceLabel } from "@/lib/site-config"

/**
 * Objeciones de compra, respondidas donde se decide.
 *
 * Una sola fuente para Home, Contacto y /soluciones (Fase 6). Dos reglas:
 *
 *  1. Lo que ya está aprobado en la base de conocimiento (Wix, fuera de
 *     CDMX, capacitación) se reutiliza TAL CUAL: la misma respuesta en el
 *     sitio y en el Centro de Atención, sin dos versiones que se contradigan.
 *  2. Nada de cifras que no existan. El costo del segundo año (D16) usa solo
 *     el precio del plan de seguimiento; cuando haya una cifra de dominio y
 *     hosting por separado, se añade aquí y en ningún otro lado.
 *
 * La propiedad (D2) se queda como está: se acuerda por escrito y un experto
 * la explica. No se inventa una cláusula.
 */

export interface Objecion {
  id: string
  q: string
  a: string
}

const { terms, maintenancePlans } = siteConfig
const planSitio = maintenancePlans.find((p) => p.id === "sitio")!

/** Respuesta de la base de conocimiento; si alguien borra la entrada, falla el build, no el sitio. */
function kb(id: string): { q: string; a: string } {
  const e = getEntry(id)
  if (!e) throw new Error(`Objeción: falta la entrada «${id}» en la base de conocimiento`)
  return { q: e.question, a: e.answer }
}

export const OBJECIONES: Record<string, Objecion> = {
  propiedad: {
    id: "propiedad",
    q: "¿El sitio y mis datos son míos?",
    a: "Qué es tuyo y qué se te entrega se deja por escrito antes de empezar, junto con el alcance y los tiempos. No pagas nada antes de tenerlo. Si quieres verlo antes de decidir, escríbele a un experto y te lo explica.",
  },
  anio2: {
    id: "anio2",
    q: "¿Cuánto pago después del primer año?",
    a: `Dominio y hosting van incluidos el primer año. Después puedes seguir con el plan de seguimiento (${priceLabel(planSitio.price)}/mes, IVA incluido), que cubre dominio, hosting, respaldos y actualizaciones, o encargarte tú de mantenerlos vigentes. El sitio no se apaga si no contratas el plan.`,
  },
  wix: { id: "wix", ...kb("por-que-no-un-constructor") },
  fuera: { id: "fuera", ...kb("trabajan-fuera-cdmx") },
  noApruebo: {
    id: "noApruebo",
    q: "¿Qué pasa si no lo apruebo?",
    a: `Si no lo apruebas, no pagas el ${terms.payment.onDelivery}% final y seguimos ajustando hasta cumplir lo acordado por escrito.`,
  },
  loQueTengo: {
    id: "loQueTengo",
    q: "¿Puedo aprovechar lo que ya tengo? ¿Tengo que detener mi operación?",
    a: "Sí. Lo primero es revisar lo que ya tienes —dominio, sitio, redes, hojas de cálculo— y decirte qué sirve y qué estorba. Tu negocio no tiene que detenerse: sigues trabajando como hoy mientras se construye lo nuevo.",
  },
  capacitacion: { id: "capacitacion", ...kb("capacitacion-equipo") },
  publicidad: {
    id: "publicidad",
    q: "¿Necesito pagar publicidad para que funcione?",
    a: "No. El sitio funciona sin publicidad: sirve para que quien ya te encuentra —por recomendación, redes o Google— cotice, reserve o te escriba sin fricción. Si más adelante quieres que te encuentren más personas, es una decisión aparte, y la consultoría de marketing ayuda a decidir si te conviene.",
  },
}

/** Conjuntos por lugar: se decide qué ve cada visitante en cada punto. */
export const OBJECIONES_HOME: Objecion[] = [
  OBJECIONES.propiedad,
  OBJECIONES.noApruebo,
  OBJECIONES.anio2,
  OBJECIONES.wix,
  OBJECIONES.fuera,
]

export const OBJECIONES_CONTACTO: Objecion[] = [
  OBJECIONES.noApruebo,
  OBJECIONES.propiedad,
  OBJECIONES.loQueTengo,
  OBJECIONES.capacitacion,
  OBJECIONES.publicidad,
  OBJECIONES.fuera,
]

export const OBJECIONES_SOLUCIONES: Objecion[] = [
  OBJECIONES.wix,
  OBJECIONES.loQueTengo,
  OBJECIONES.anio2,
  OBJECIONES.propiedad,
  OBJECIONES.noApruebo,
]
