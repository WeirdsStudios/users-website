/**
 * Calculadora «¿Cuánto te cuesta seguir trabajando igual?» (D10).
 *
 * SEPARADA DEL DIAGNÓSTICO a propósito: el Diagnóstico dice qué conviene
 * construir; esto solo multiplica números que la persona escribe. No lleva
 * valores por defecto, no compara contra ningún precio de USERS y no calcula
 * retorno: todo lo que sale es hipotético y depende de lo que se capturó.
 */

export interface EntradaCosto {
  /** Horas a la semana que se van en tareas a mano (cotizar, agendar, contestar lo mismo…). */
  horasSemana: number | null
  /** Lo que vale una hora de tu tiempo o de quien lo hace, en MXN. */
  valorHora: number | null
  /** Clientes que se te escapan al mes por no alcanzar a contestar a tiempo. */
  perdidosMes: number | null
  /** Cuánto deja en promedio una venta, en MXN. */
  ticket: number | null
  /** De esos clientes, ¿qué porcentaje (0–100) crees que sí habría comprado? */
  porcentajeCompra: number | null
}

export interface ResultadoCosto {
  /** Tiempo en tareas a mano, convertido a pesos al mes. */
  tiempoMes: number
  /** Ventas que se pierden al mes, según lo que la persona estimó. */
  ventasMes: number
  totalMes: number
  totalAnio: number
  /** true si no se capturó nada: no hay cifra que mostrar. */
  vacio: boolean
}

/** Semanas por mes: 52 / 12, redondeado a dos decimales. */
export const SEMANAS_POR_MES = 4.33

const num = (v: number | null) => (typeof v === "number" && Number.isFinite(v) && v > 0 ? v : 0)

export function calcularCosto(e: EntradaCosto): ResultadoCosto {
  const tiempoMes = num(e.horasSemana) * SEMANAS_POR_MES * num(e.valorHora)
  const pct = Math.min(num(e.porcentajeCompra), 100) / 100
  const ventasMes = num(e.perdidosMes) * pct * num(e.ticket)
  const totalMes = Math.round(tiempoMes + ventasMes)
  return {
    tiempoMes: Math.round(tiempoMes),
    ventasMes: Math.round(ventasMes),
    totalMes,
    totalAnio: totalMes * 12,
    vacio: totalMes === 0,
  }
}
