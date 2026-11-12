/**
 * Contrato de entrada de la capa de leads.
 *
 * `analisis_negocio` es la bandeja de leads del CRM (/crm/leads). Cualquier
 * origen comercial —Motor de Análisis hoy, formularios después— entra por
 * `ingestLead` con esta forma.
 */

export type LeadSource = "motor_analisis" | "contacto" | "formulario_comercial"

export interface LeadContact {
  name: string
  email: string
  whatsapp: string
}

export interface LeadDiagnosis {
  ref?: string | null
  prioridad?: string | null
  categoria?: string | null
  producto?: string | null
  oferta?: string | null
  titular?: string | null
}

export interface LeadInput {
  source: LeadSource
  contact: LeadContact
  business?: { name?: string | null; industry?: string | null }
  /** Respuestas del cuestionario, ya limpias. Nunca datos de contacto. */
  answers?: Record<string, string | string[]>
  diagnosis?: LeadDiagnosis
}

/** Fila que se inserta en `analisis_negocio`. Sin cambios de esquema. */
export interface LeadRow {
  status: "completado"
  nombre_negocio: string | null
  giro: string | null
  respuestas: Record<string, string | string[]>
  diagnostico: Record<string, string | null>
  referencia: string
  nombre_contacto: string
  email: string
  whatsapp: string
}

export interface LeadResult {
  ref: string
  /** Fuente de verdad: el envío solo es exitoso si esto es `true`. */
  persisted: boolean
  notified: boolean
}
