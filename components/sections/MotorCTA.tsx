import Link from "next/link"
import { CTA } from "@/lib/cta"

/**
 * El Motor de Análisis es la puerta de entrada gratuita a trabajar con USERS,
 * así que esta sección tiene peso de bloque principal (fondo oscuro, ancho
 * completo) en vez de ser una card más.
 *
 * PLAN_FOTOS_V1 · A5 (captura 10): titular verificable y la mitad de texto.
 *
 * Lo que el titular promete y por qué es verdad:
 *   · "5 pasos": STEPS en lib/motor/questions.ts tiene 5 entradas, con 12
 *     preguntas (solo `businessName` es texto libre; `revenue` es opcional).
 *   · "un diagnóstico": es orientativo, calculado en el navegador a partir de
 *     las respuestas (lib/motor/diagnose.ts). No se dice "sabrás".
 *   · "qué le falta … y por dónde empezar": prioridades por dimensión, qué
 *     resolver primero, qué puede esperar y un punto de partida de inversión,
 *     con la nota de que el alcance exacto se cotiza aparte.
 *   · "Lo ves en pantalla al terminar": el diagnóstico se muestra completo
 *     sin pedir datos. Nada llega por correo a la persona: el aviso de Resend
 *     va a USERS, y solo si la persona decide dejar su contacto.
 *
 * Lo que NO devuelve, y por eso no se anuncia: un desglose de inversión por
 * módulo, un tiempo de entrega y una agenda. Tampoco se dice cuánto tarda:
 * "unos 8 minutos" nunca se midió.
 *
 * Sin imagen: la captura anterior (imgs/portfolio/motor-analisis.webp) era de
 * una versión vieja del Motor, con proyecciones de impacto y una sesión
 * agendada que ya no existen, y datos de contacto de una persona. La captura
 * actual entra en la Fase B.
 */
const puntos = ["Qué te falta y qué resolver primero", "Qué puede esperar", "Una referencia de inversión, o si conviene cotizar"]

export default function MotorCTA() {
  return (
    <section id="analisis" className="bg-[#0A0A0A] text-white py-12 lg:py-20">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-12 lg:gap-12 xl:gap-16 lg:items-end">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-widest uppercase text-[#4cfc0f] border border-[#4cfc0f]/30 px-3 py-1.5">
              Gratis · sin compromiso
            </span>

            <h2 className="text-[1.6rem] sm:text-3xl lg:text-[2.75rem] font-bold leading-[1.15] mt-4 lg:mt-6 text-balance tracking-tight">
              En 5 pasos, un diagnóstico de qué le falta a tu negocio y por
              dónde empezar.
            </h2>
          </div>

          <div className="lg:col-span-5 mt-5 lg:mt-0">
            <p className="text-[#B0B0B0] text-base lg:text-lg leading-relaxed">
              Lo ves en pantalla al terminar. Sin hablar con nadie hasta que tú
              quieras.
            </p>

            <ul className="mt-5 space-y-2.5">
              {puntos.map((p) => (
                <li key={p} className="flex items-start gap-3 text-sm text-white">
                  <svg
                    viewBox="0 0 16 16"
                    className="w-4 h-4 mt-0.5 shrink-0 text-[#4cfc0f]"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="m3 8.5 3.2 3L13 4.5" />
                  </svg>
                  {p}
                </li>
              ))}
            </ul>

            <Link
              href="/analisis"
              className="group mt-7 w-full sm:w-auto bg-[#4cfc0f] text-black font-bold px-8 py-4 text-base inline-flex items-center justify-center gap-3 hover:shadow-[0_0_28px_rgba(76,252,15,0.35)] motion-safe:transition-shadow motion-safe:active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              {CTA.analizarGratis}
              <span
                className="motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5"
                aria-hidden="true"
              >
                →
              </span>
            </Link>
            <p className="text-xs text-[#8A8A8A] mt-3">
              12 preguntas, todas menos una de opción múltiple · sin registro ni
              tarjeta
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
