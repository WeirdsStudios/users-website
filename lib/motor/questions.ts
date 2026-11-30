import type { DimensionId } from "./types"

/**
 * El cuestionario, como datos.
 *
 * Cada pregunta declara `feeds`: a qué dimensiones alimenta. El tipo lo exige,
 * así que no se puede añadir una pregunta decorativa sin que el compilador
 * pregunte para qué sirve. En la versión anterior diez preguntas se guardaban
 * y no tocaban ninguna conclusión; esta restricción existe para que no vuelva
 * a pasar sin que alguien lo note.
 *
 * `why` se muestra a la persona cuando la pregunta puede sentirse invasiva.
 */

export type FieldKind = "single" | "multi" | "text" | "email" | "tel"

export interface Option {
  value: string
  label: string
  /** Pista corta bajo la opción. Solo cuando la etiqueta no basta. */
  hint?: string
}

export interface Question {
  id: string
  step: number
  kind: FieldKind
  label: string
  /** Por qué lo preguntamos. Se muestra tal cual. */
  why?: string
  placeholder?: string
  required?: boolean
  options?: Option[]
  /** Dimensiones que esta respuesta alimenta. Vacío no es válido. */
  feeds: readonly DimensionId[]
  /**
   * Solo se muestra si devuelve true. Una pregunta oculta no es obligatoria,
   * no se envía y no entra en el diagnóstico (ver `pruneHidden`).
   */
  showIf?: (a: Answers) => boolean
}

export const STEPS = [
  { n: 1, title: "Tu negocio", subtitle: "Para entender de qué estamos hablando" },
  { n: 2, title: "Qué quieres mejorar", subtitle: "Lo que más te pesa hoy" },
  { n: 3, title: "Cómo trabajas hoy", subtitle: "De dónde llegan tus clientes y qué haces a mano" },
  { n: 4, title: "Qué necesitas", subtitle: "Lo que tu sitio haría por ti" },
  { n: 5, title: "Para ajustar el resultado", subtitle: "Opcional · puedes pasar directo a tu diagnóstico" },
  // No hay paso de contacto: el diagnóstico se entrega completo y los datos se
  // piden después, cuando la persona ya sabe si le sirve.
  //
  // ORDEN (Fase 4): giro → qué quieres mejorar → cómo trabajas → qué necesitas
  // → opcionales (tamaño, ingresos) → nombre del negocio al final. Lo que se
  // siente personal o invasivo va último y es opcional: quien no lo contesta
  // recibe el mismo diagnóstico.
] as const

export const QUESTIONS: Question[] = [

  // ── 1. Tu negocio ─────────────────────────────────────────────────────
  {
    id: "industry",
    step: 1,
    kind: "single",
    label: "¿A qué se dedica?",
    required: true,
    feeds: ["presencia", "operacion", "clientes"],
    options: [
      { value: "restaurante", label: "Restaurante o alimentos" },
      { value: "retail", label: "Tienda o comercio" },
      { value: "servicios", label: "Servicios profesionales" },
      { value: "fitness", label: "Gimnasio o estudio fitness" },
      { value: "salud", label: "Consultorio o clínica" },
      { value: "eventos", label: "Eventos o banquetes" },
      { value: "b2b", label: "Venta a otras empresas" },
      { value: "belleza", label: "Belleza y bienestar" },
      { value: "educacion", label: "Educación y academias" },
      { value: "otro", label: "Otro" },
    ],
  },

  // ── 2. Qué quieres mejorar ─────────────────────────────────────────────────────
  {
    id: "priority",
    step: 2,
    kind: "single",
    label: "Si pudieras resolver una sola cosa este año, ¿cuál sería?",
    required: true,
    feeds: ["presencia", "adquisicion", "operacion", "clientes"],
    options: [
      { value: "vender-mas", label: "Que me encuentren y me compren más" },
      { value: "menos-manual", label: "Dejar de hacer tanto a mano" },
      { value: "atender-mejor", label: "Que mis clientes resuelvan solos" },
      { value: "ordenar", label: "Tener el negocio ordenado y medido" },
      { value: "crecer", label: "Poder crecer sin que se caiga todo" },
      { value: "no-se", label: "No sé por dónde empezar" },
    ],
  },
  {
    id: "pricingClarity",
    step: 2,
    kind: "single",
    label: "¿Qué tan claro tienes cuánto cobrar y qué ofrecer?",
    why: "A veces el primer paso no es construir nada, sino ordenar precios y oferta.",
    required: true,
    feeds: ["adquisicion", "escalabilidad"],
    options: [
      { value: "claro", label: "Lo tengo claro" },
      { value: "duda", label: "Dudo de mis precios o de mis paquetes" },
      { value: "margen", label: "No sé cuánto me deja cada venta" },
    ],
  },

  // ── 3. Cómo trabajas hoy ─────────────────────────────────────────────────────
  {
    id: "acquisition",
    step: 3,
    kind: "multi",
    label: "¿Por dónde te llegan los clientes?",
    required: true,
    feeds: ["adquisicion", "presencia"],
    options: [
      { value: "recomendacion", label: "Recomendación de boca en boca" },
      { value: "redes", label: "Redes sociales" },
      { value: "whatsapp", label: "WhatsApp directo" },
      { value: "google", label: "Búsquedas en Google" },
      { value: "local", label: "Pasan por el local" },
      { value: "publicidad", label: "Publicidad pagada" },
    ],
  },
  {
    id: "closeProcess",
    step: 3,
    kind: "single",
    label: "Cuando alguien se interesa, ¿cómo sigue el proceso?",
    required: true,
    feeds: ["adquisicion", "clientes"],
    options: [
      { value: "manual-todo", label: "Le contesto yo cada mensaje, desde cero" },
      { value: "manual-cotiza", label: "Contesto y armo la cotización a mano" },
      { value: "parcial", label: "Algo está automatizado, el resto no" },
      { value: "automatizado", label: "El cliente puede avanzar solo" },
    ],
  },
  {
    id: "manualWork",
    step: 3,
    kind: "multi",
    label: "¿Qué haces a mano hoy?",
    why: "Aquí es donde suele estar el tiempo que se recupera.",
    required: true,
    feeds: ["operacion", "escalabilidad"],
    options: [
      { value: "agenda", label: "Agendar citas o reservas" },
      { value: "cobros", label: "Registrar cobros y ventas" },
      { value: "inventario", label: "Llevar inventario" },
      { value: "clientes", label: "Anotar datos de clientes" },
      { value: "recordatorios", label: "Recordar vencimientos o seguimientos" },
      { value: "reportes", label: "Armar reportes o cortes" },
      { value: "ninguno", label: "Casi todo ya está sistematizado" },
    ],
  },
  {
    id: "tools",
    step: 3,
    kind: "single",
    label: "¿Con qué llevas la información del negocio?",
    required: true,
    feeds: ["tecnologia", "operacion"],
    options: [
      { value: "papel", label: "Papel, libreta o memoria" },
      { value: "excel", label: "Excel o Google Sheets" },
      { value: "apps", label: "Varias apps que no se hablan entre sí" },
      { value: "sistema", label: "Un sistema que ya integra casi todo" },
    ],
  },

  // ── 4. Qué necesitas ─────────────────────────────────────────────────────
  {
    id: "hasWebsite",
    step: 4,
    kind: "single",
    label: "¿Tienes sitio web hoy?",
    required: true,
    feeds: ["presencia"],
    options: [
      { value: "no", label: "No tengo" },
      { value: "redes", label: "Solo redes sociales" },
      { value: "viejo", label: "Tengo uno, pero está desactualizado" },
      { value: "si", label: "Sí, y funciona bien" },
    ],
  },
  {
    id: "customerAsks",
    step: 4,
    kind: "multi",
    label: "¿Qué te preguntan tus clientes una y otra vez?",
    required: true,
    feeds: ["clientes", "presencia"],
    options: [
      { value: "precios", label: "Precios o cotizaciones" },
      { value: "disponibilidad", label: "Si hay lugar o cupo" },
      { value: "estado", label: "Cómo va su pedido o su cuenta" },
      { value: "catalogo", label: "Qué tienen o qué servicios dan" },
      { value: "horarios", label: "Horarios y ubicación" },
      { value: "pago", label: "Quieren pagar o apartar en línea" },
      { value: "pocas", label: "Casi no preguntan, ya está claro" },
    ],
  },
  {
    id: "siteDoes",
    step: 4,
    kind: "multi",
    label: "¿Qué quieres que haga tu sitio por ti?",
    why: "Lo que elijas define qué tan grande es el proyecto: una sola función cabe en un sitio; varias, o cuentas de usuario, piden una plataforma.",
    required: true,
    feeds: ["presencia", "clientes", "operacion"],
    options: [
      { value: "informar", label: "Que me encuentren y me contacten" },
      { value: "cotizar", label: "Que el cliente cotice solo" },
      { value: "vender", label: "Vender y cobrar en línea" },
      { value: "citas", label: "Recibir solicitudes de cita" },
      { value: "reservar", label: "Reservas con calendario y recordatorios" },
      { value: "cuentas_clientes", label: "Que mis clientes entren con su cuenta" },
      { value: "panel_equipo", label: "Que mi equipo administre con permisos por puesto" },
    ],
  },
  {
    id: "catalogSize",
    step: 4,
    kind: "single",
    label: "Más o menos, ¿cuántos productos venderías?",
    required: true,
    feeds: ["clientes", "escalabilidad"],
    showIf: (a) => asList(a.siteDoes).includes("vender"),
    options: [
      { value: "hasta10", label: "Hasta 10" },
      { value: "mas10", label: "Más de 10" },
    ],
  },
  {
    id: "timeline",
    step: 4,
    kind: "single",
    label: "¿Para cuándo te gustaría tenerlo funcionando?",
    required: true,
    feeds: ["escalabilidad"],
    options: [
      { value: "urgente", label: "Lo antes posible" },
      { value: "normal", label: "En los próximos meses" },
      { value: "explorando", label: "Estoy explorando, sin prisa" },
    ],
  },

  // ── 5. Para ajustar el resultado (opcional) ─────────────────────────────────────────────────────
  {
    id: "size",
    step: 5,
    kind: "single",
    label: "¿De qué tamaño es el equipo?",
    why: "Cambia qué tanto sentido tiene automatizar y con qué orden. Si lo dejas vacío, no suponemos equipo.",
    required: false,
    feeds: ["operacion", "escalabilidad"],
    options: [
      { value: "solo", label: "Solo yo" },
      { value: "2-5", label: "2 a 5 personas" },
      { value: "6-20", label: "6 a 20 personas" },
      { value: "20+", label: "Más de 20" },
    ],
  },
  {
    id: "revenue",
    step: 5,
    kind: "single",
    label: "¿En qué rango están tus ingresos mensuales?",
    why: "Nos ayuda a dimensionar qué inversión y qué alcance tienen sentido para el tamaño actual del negocio. No cambia el diagnóstico, sí el orden de lo que conviene construir primero.",
    required: false,
    feeds: ["escalabilidad"],
    options: [
      { value: "menos-50k", label: "Menos de $50,000" },
      { value: "50k-150k", label: "$50,000 a $150,000" },
      { value: "150k-500k", label: "$150,000 a $500,000" },
      { value: "500k+", label: "Más de $500,000" },
      { value: "prefiero-no", label: "Prefiero no decirlo" },
    ],
  },
  {
    id: "businessName",
    step: 5,
    kind: "text",
    label: "¿Cómo se llama tu negocio?",
    why: "Solo para personalizar el resultado en pantalla. No se envía a ningún lado a menos que tú nos contactes.",
    placeholder: "Ej. Taquería El Güero",
    required: false,
    feeds: ["presencia"],
  },
]

export type Answers = Record<string, string | string[] | undefined>

function asList(v: string | string[] | undefined): string[] {
  return Array.isArray(v) ? v : v ? [v] : []
}

/** ¿Se muestra esta pregunta con las respuestas actuales? */
export const isVisible = (q: Question, answers: Answers) => !q.showIf || q.showIf(answers)

/** Preguntas visibles de un paso, en orden. */
export const questionsForStep = (step: number, answers: Answers = {}) =>
  QUESTIONS.filter((q) => q.step === step && isVisible(q, answers))

/** Preguntas obligatorias y visibles de un paso. Sirve para validar antes de avanzar. */
export const requiredForStep = (step: number, answers: Answers = {}) =>
  questionsForStep(step, answers).filter((q) => q.required)

/**
 * Quita las respuestas de preguntas ocultas.
 *
 * Si alguien eligió «Vender», contestó cuántos productos y luego quitó
 * «Vender», la respuesta de productos sigue en memoria. No debe enviarse ni
 * pesar en el diagnóstico: la pregunta ya no existe para esa persona.
 */
export function pruneHidden(answers: Answers): Answers {
  const out: Answers = { ...answers }
  for (const q of QUESTIONS) if (!isVisible(q, answers)) delete out[q.id]
  return out
}

export function isStepComplete(step: number, answers: Answers): boolean {
  return requiredForStep(step, answers).every((q) => {
    const v = answers[q.id]
    if (Array.isArray(v)) return v.length > 0
    return typeof v === "string" && v.trim().length > 0
  })
}

/**
 * Lo ya contestado en un paso, en palabras: «Restaurante o alimentos», «3
 * opciones». Se muestra bajo «Paso X de 5» para que la persona vea que sus
 * respuestas se quedaron. Nunca incluye el nombre del negocio: es una línea
 * que se ve en pantalla compartida y no hace falta.
 */
export function answeredSummary(step: number, answers: Answers): string[] {
  const out: string[] = []
  for (const q of questionsForStep(step, answers)) {
    if (q.kind === "text") continue
    const v = answers[q.id]
    const list = Array.isArray(v) ? v : v ? [v] : []
    if (list.length === 0) continue
    if (q.kind === "multi" && list.length > 1) {
      out.push(`${list.length} opciones`)
      continue
    }
    const label = q.options?.find((o) => o.value === list[0])?.label
    if (label) out.push(label)
  }
  return out
}
