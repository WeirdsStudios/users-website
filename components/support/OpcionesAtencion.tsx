import { siteConfig } from "@/lib/site-config"

/**
 * Las dos formas de ser atendido, como dos recuadros separados.
 *
 * Antes eran una lista de dos términos pegados («Centro automatizado ·
 * siempre» / «Especialista USERS») y no se distinguía qué hace cada una ni
 * cuándo. Ahora cada opción tiene su propio recuadro, su ícono, su acento y
 * su etiqueta de disponibilidad:
 *   A · Asistente automático — 24/7 (acento verde, relleno).
 *   B · Un especialista — con horario (acento blanco, contorno).
 *
 * Sin promesas de tiempo de respuesta: el horario sale de siteConfig.contact
 * y fuera de él la solicitud queda registrada, nada más.
 *
 * Los trazos son de Lucide (licencia ISC) copiados como SVG inline para no
 * añadir JS de cliente (mismo criterio que CentroAtencion): bot y user-round.
 */
const ICONO_ASISTENTE = [
  "M12 8V4H8",
  "M6 8h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2Z",
  "M2 14h2",
  "M20 14h2",
  "M15 13v2",
  "M9 13v2",
]
const ICONO_ESPECIALISTA = ["M12 3a5 5 0 1 0 0 10a5 5 0 1 0 0-10", "M20 21a8 8 0 0 0-16 0"]

function Icono({ trazos }: { trazos: string[] }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-5 h-5"
      aria-hidden="true"
    >
      {trazos.map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  )
}

export default function OpcionesAtencion({ className = "" }: { className?: string }) {
  const { supportHours, supportDaysLabel } = siteConfig.contact
  const horario = `${supportDaysLabel.replace(/^Lunes/, "Lun").replace(/sábado$/, "sáb")} · ${supportHours.from.replace(/^0/, "")} a ${supportHours.to.replace(/^0/, "")} h`

  return (
    <ul className={`grid gap-3 ${className}`}>
      {/* A · Asistente automático */}
      <li className="border border-[#4cfc0f]/40 bg-[#0A0A0A] p-4">
        <div className="flex items-center gap-3">
          <span className="flex items-center justify-center size-10 shrink-0 bg-[#4cfc0f]/10 border border-[#4cfc0f]/40 text-[#4cfc0f]">
            <Icono trazos={ICONO_ASISTENTE} />
          </span>
          <div className="min-w-0">
            <p className="text-sm font-bold text-white">Asistente automático</p>
            <span className="inline-block mt-1 font-mono text-[9px] uppercase tracking-[0.14em] bg-[#4cfc0f] text-black px-2 py-0.5">
              24/7
            </span>
          </div>
        </div>
        <p className="text-[#B0B0B0] text-[13px] mt-3 leading-relaxed">
          Responde tus dudas al instante, te orienta y deja lista tu solicitud.
        </p>
      </li>

      {/* B · Un especialista */}
      <li className="border border-[#3A3A3A] bg-[#0A0A0A] p-4">
        <div className="flex items-center gap-3">
          <span className="flex items-center justify-center size-10 shrink-0 border border-[#555] text-white">
            <Icono trazos={ICONO_ESPECIALISTA} />
          </span>
          <div className="min-w-0">
            <p className="text-sm font-bold text-white">Un especialista</p>
            <span className="inline-block mt-1 font-mono text-[9px] uppercase tracking-[0.14em] border border-[#777] text-white px-2 py-0.5">
              {horario}
            </span>
          </div>
        </div>
        <p className="text-[#B0B0B0] text-[13px] mt-3 leading-relaxed">
          Para ajustes, problemas con tu proyecto y dudas que el asistente no
          resuelva. Fuera de ese horario, tu solicitud queda registrada.
        </p>
        <p className="text-[#8A8A8A] text-[12px] mt-2">Hora del centro de México.</p>
      </li>
    </ul>
  )
}
