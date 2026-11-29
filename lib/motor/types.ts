import type { ConsultoriaId, OfferId } from "@/lib/site-config"
import type { ProjectStatus } from "@/lib/projects"

/**
 * Motor de Análisis — modelo del diagnóstico.
 *
 * PROBLEMA QUE RESUELVE ESTA VERSIÓN
 * La anterior preguntaba 16 cosas sobre el negocio y usaba 6. Ingresos,
 * clientes al mes, ticket promedio, años operando, empleados, sucursales,
 * cómo consigue clientes, si tiene sitio, qué le urge y su presupuesto se
 * guardaban en la base y no tocaban ninguna conclusión. El resultado era el
 * mismo para dos negocios completamente distintos del mismo giro.
 *
 * REGLA ESTRUCTURAL
 * Cada pregunta declara a qué dimensión alimenta. Una pregunta sin dimensión
 * no se puede añadir al cuestionario: el tipo no lo permite. Es la única
 * forma de que "si lo pregunto, lo uso" sobreviva a la siguiente edición.
 */

/** Las seis dimensiones que el cuestionario puede alimentar de verdad. */
export type DimensionId =
  | "presencia"
  | "adquisicion"
  | "operacion"
  | "clientes"
  | "tecnologia"
  | "escalabilidad"

export const DIMENSIONS: { id: DimensionId; label: string; question: string }[] = [
  {
    id: "presencia",
    label: "Presencia",
    question: "¿Te encuentran, te entienden y pueden contactarte?",
  },
  {
    id: "adquisicion",
    label: "Adquisición",
    question: "¿De dónde llegan tus clientes y qué tan predecible es?",
  },
  {
    id: "operacion",
    label: "Operación",
    question: "¿Cuánto del trabajo diario es manual o repetido?",
  },
  {
    id: "clientes",
    label: "Experiencia del cliente",
    question: "¿Cuántas cosas tiene que preguntarte tu cliente para avanzar?",
  },
  {
    id: "tecnologia",
    label: "Tecnología",
    question: "¿Las herramientas que ya usas se hablan entre sí?",
  },
  {
    id: "escalabilidad",
    label: "Escalabilidad",
    question: "¿Qué se rompe primero si el negocio crece al doble?",
  },
]

/**
 * Estado de una dimensión.
 *
 * Categorías, no porcentajes. Un "73/100" se ve profesional y no significa
 * nada: nadie puede explicar por qué no fue 71. Estas cuatro sí se pueden
 * sostener frente a la persona que respondió.
 */
export type DimensionState = "solido" | "funcional" | "oportunidad" | "prioridad"

export const STATE_LABEL: Record<DimensionState, string> = {
  solido: "Bien resuelto",
  funcional: "Funciona, con margen",
  oportunidad: "Oportunidad clara",
  prioridad: "Prioridad",
}

/** Orden de severidad: lo primero es lo que más urge. */
export const STATE_RANK: Record<DimensionState, number> = {
  prioridad: 0,
  oportunidad: 1,
  funcional: 2,
  solido: 3,
}

export interface DimensionResult {
  id: DimensionId
  label: string
  state: DimensionState
  /**
   * Por qué salió así, en palabras de la persona. Cada entrada procede de una
   * respuesta concreta: si no hay evidencia, no hay observación.
   */
  evidence: string[]
}

/** Momento en que conviene atacar cada oportunidad. */
export type Horizon = "ahora" | "despues" | "mas_adelante"

export const HORIZON_LABEL: Record<Horizon, string> = {
  ahora: "Ahora",
  despues: "Después",
  mas_adelante: "Más adelante",
}

export interface Opportunity {
  horizon: Horizon
  title: string
  body: string
  /** Solución de USERS relacionada, si aplica. */
  solution?: string
}

/**
 * Familia de DIAGNÓSTICO. Describe qué le pasa al negocio.
 *
 * NO es el nivel comercial. Se conserva porque sigue siendo útil —separa
 * "necesita presencia" de "necesita operación" de "no necesita nada"— y
 * porque ya viaja a analytics y a la base desde hace meses; cambiarla
 * rompería la comparación histórica de los leads.
 *
 * Lo que cambia es que ya no se usa como sustituto del precio: para eso
 * está `offer`.
 *
 * Los leads anteriores a la V1.1 pueden traer otra categoría (la que
 * recomendaba una marca propia). Ya no se genera: esas marcas salieron de users.mx.
 */
export type RecommendationCategory =
  | "web"
  | "web_plus"
  | "software"
  | "no_custom"

/** La función que incluye un Sitio Funcional (MOTOR_AUDITORIA_V1 §4.2). */
export type FuncionId = "tienda" | "cotizador" | "cita" | "catalogo" | "captacion"

/**
 * Por qué una Plataforma, en el orden en que se eligen sus textos (§5.2 y
 * §5.3). Las variantes que salen de algo que la persona pidió explícitamente
 * van primero; "operacion" es la que se infiere de cómo trabaja hoy.
 */
export type PlataformaVariante =
  | "gimnasio"
  | "reservas"
  | "tienda"
  | "cuentas"
  | "estado"
  | "varias"
  | "operacion"

/** Proyecto parecido, solo si existe en `lib/projects.ts`. */
export interface CasoComparable {
  slug: string
  name: string
  status: ProjectStatus
}

/** Servicio de consultoría sugerido. Nombre y precio salen de siteConfig. */
export interface ConsultoriaSugerida {
  id: ConsultoriaId
  nombre: string
  /** "$1,490 MXN, IVA incluido" · "$2,490 MXN/mes, IVA incluido". */
  precio: string
  esMensual: boolean
  /** Una línea con la evidencia: «Dijiste que dudas de tus precios.» */
  porQue: string
}

export interface Recommendation {
  category: RecommendationCategory
  /**
   * Nivel comercial desde el que parte la propuesta.
   *
   * SEPARADO DEL DIAGNÓSTICO A PROPÓSITO. Antes el precio salía de una
   * constante global y decía "proyectos desde" el piso de entrada incluso cuando la
   * recomendación era una operación completa: un piso tres veces menor al
   * nivel que acababa de recomendar.
   *
   * `null` significa que no hay proyecto que vender ahora mismo —y eso es una
   * respuesta legítima, no un hueco que rellenar.
   */
  offer: OfferId | null
  title: string
  body: string
  /** Solo con Sitio Funcional: la función que incluye. */
  funcion?: FuncionId
  /** Solo con Plataforma: qué la justifica y qué textos lleva. */
  variante?: PlataformaVariante
  /**
   * Proyecto parecido que se puede ver. Ausente cuando no hay uno que
   * corresponda o cuando su slug todavía no existe en `lib/projects.ts`:
   * no se inventan enlaces.
   */
  caso?: CasoComparable
  /**
   * Hasta dos servicios de consultoría (§6). Ausente cuando ninguna regla se
   * cumple: el bloque nunca se rellena.
   */
  consultoria?: ConsultoriaSugerida[]
  /** Qué construiríamos primero. */
  fase_inicial: string[]
  /** Qué puede esperar a una segunda etapa. */
  evolucion: string[]
  /**
   * true cuando el nivel se eligió de forma conservadora y el descubrimiento
   * podría revelar que hace falta uno mayor. Se dice, no se esconde.
   */
  podriaEscalar?: boolean
}

export interface Diagnosis {
  /** Titular derivado del diagnóstico, no una frase fija. */
  headline: string
  /** Dimensión que más pesa ahora. */
  prioridad: DimensionResult
  dimensions: DimensionResult[]
  /** Entre 3 y 5, solo con evidencia. */
  observaciones: string[]
  oportunidades: Opportunity[]
  recomendacion: Recommendation
  /** Por qué esta recomendación y no otra. Conecta respuestas reales. */
  razones: string[]
  /** Contexto de inversión. Nunca una cifra cerrada del proyecto. */
  inversion: {
    /** Nombre del nivel, p. ej. "Sitio Funcional". Vacío cuando no hay proyecto. */
    nivel: string | null
    /**
     * "$8,900 MXN, IVA incluido" del nivel recomendado; en App a medida, «A
     * cotizar tras un diagnóstico de tu proceso». Vacío cuando no hay proyecto.
     */
    desde: string | null
    /** Precisión bajo el precio, p. ej. «Hasta 10 productos.» */
    detalle: string | null
    /** Frase completa ya armada, para superficies que solo quieren una línea. */
    entrada: string
    nota: string
    /** true cuando el alcance obliga a cotizar en vez de dar un punto de partida. */
    requiereCotizacion: boolean
  }
  /** Identificador corto para retomar la conversación. */
  ref: string
}
