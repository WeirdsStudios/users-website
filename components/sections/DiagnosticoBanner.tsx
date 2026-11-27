import Link from "next/link"
import { CTA } from "@/lib/cta"

/**
 * Banner del diagnóstico gratuito (C18 · C), justo debajo de «Antes de
 * invertir». La consultoría es de pago; aquí se recuerda que el primer paso,
 * el Motor de Análisis, no cuesta.
 *
 * Sin foto (para no repetir imágenes), sin precios, sin contador de tiempo y
 * sin «sin compromiso». Reusa el lenguaje visual del sitio: bloque oscuro con
 * marcas de esquina sobre el fondo blanco de la sección anterior, y el botón
 * verde del Motor con el texto de lib/cta.
 *
 * Sin padding superior: la sección de consultoría ya deja el aire de arriba.
 */
export default function DiagnosticoBanner() {
  return (
    <section aria-labelledby="diagnostico-banner-titulo" className="bg-white pb-12 lg:pb-20">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="relative corner-marks border border-[#1F1F1F] bg-[#0A0A0A] text-white px-5 py-8 sm:px-8 lg:px-12 lg:py-10 lg:flex lg:items-center lg:justify-between lg:gap-12">
          <div className="max-w-2xl">
            <span className="font-mono text-[10px] sm:text-[11px] tracking-[0.18em] uppercase text-[#4cfc0f]">
              Diagnóstico gratuito
            </span>
            <h2
              id="diagnostico-banner-titulo"
              className="text-xl sm:text-2xl lg:text-[1.75rem] font-bold leading-[1.2] mt-3 text-balance tracking-tight"
            >
              Empieza por saber qué necesita tu negocio.
            </h2>
            <p className="text-[#B0B0B0] text-[15px] lg:text-base mt-3 leading-relaxed">
              Responde unas preguntas y te decimos, sin costo, qué te conviene
              construir y por dónde empezar.
            </p>
          </div>

          <Link
            href="/analisis"
            className="group mt-6 lg:mt-0 shrink-0 w-full sm:w-auto whitespace-nowrap bg-[#4cfc0f] text-black font-bold px-6 py-4 text-[15px] inline-flex items-center justify-center gap-2.5 hover:shadow-[0_0_28px_rgba(76,252,15,0.35)] motion-safe:transition-shadow motion-safe:active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            {CTA.analizar}
            <span
              className="motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5"
              aria-hidden="true"
            >
              →
            </span>
          </Link>
        </div>
      </div>
    </section>
  )
}
