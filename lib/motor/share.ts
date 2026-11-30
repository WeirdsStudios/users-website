import { QUESTIONS, type Answers } from "./questions"
import type { Diagnosis } from "./types"

/**
 * Textos que salen del Motor hacia WhatsApp o el portapapeles.
 *
 * REGLA: describen el diagnóstico, no a la persona. Nunca llevan nombre del
 * negocio, ingresos, correo ni teléfono. La referencia («DX-XXXXX») es el
 * único hilo para retomar la conversación: no es un enlace ni se puede
 * adivinar el contenido a partir de ella.
 */

const etiquetaGiro = (answers: Answers) =>
  QUESTIONS.find((q) => q.id === "industry")?.options?.find((o) => o.value === answers.industry)?.label

/** Resumen compartible. Sirve para copiar, compartir o pegar en un correo. */
export function resumenCompartible(d: Diagnosis, answers: Answers, desde?: string): string {
  const giro = etiquetaGiro(answers)
  const hoy = d.oportunidades.find((o) => o.horizon === "ahora")
  return [
    "Diagnóstico USERS",
    giro ? `Negocio: ${giro}` : "",
    `Prioridad: ${d.prioridad.label}`,
    hoy ? `Resolvería primero: ${hoy.title}` : "",
    `Recomendación inicial: ${d.recomendacion.title}`,
    d.inversion.nivel ? `Nivel sugerido: ${d.inversion.nivel}` : "",
    desde ? `Vengo de: ${desde}` : "",
    `Referencia: ${d.ref}`,
  ]
    .filter(Boolean)
    .join("\n")
}

/** Mensaje de WhatsApp: el resumen más una línea que dice qué se pide. */
export function mensajeWhatsApp(d: Diagnosis, answers: Answers, desde?: string): string {
  return `${resumenCompartible(d, answers, desde)}\n\nQuiero platicar este diagnóstico con un experto.`
}
