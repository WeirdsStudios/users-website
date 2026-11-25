import Link from "next/link"
import Image from "next/image"
import type { CSSProperties } from "react"
import { siteConfig } from "@/lib/site-config"
import { getWhatsAppLink } from "@/lib/whatsapp"
import { CTA } from "@/lib/cta"

/**
 * Cierre. Responde "ya entendí qué hacen, ¿qué hago ahora?" con dos rutas
 * según qué tan definido tenga el visitante lo que necesita — sin copy
 * genérico de transformación digital.
 *
 * CÍRCULOS (PLAN_FOTOS_V1 · B4)
 * Fotos de negocios reales en círculos que flotan alrededor del bloque, nunca
 * detrás del texto ni de los botones. Decorativos (alt="", aria-hidden).
 *   · < 1280: 5 círculos pequeños en dos franjas (sobre el titular y bajo el
 *     cierre), dentro del padding de la sección.
 *   · ≥ 1280: 9 círculos en la franja libre a la derecha del bloque, que mide
 *     max-w-3xl; se posicionan desde el centro de la sección (50% + N px).
 * Los 4 de escritorio van en display:none por debajo de 1280: una imagen lazy
 * sin caja no se descarga. Flotación solo con CSS (.flotar en globals.css).
 * circulo-06 queda fuera: es una imagen de IA con una persona.
 *
 * NITIDEZ (B5)
 * Las fotos son horizontales y object-cover las agranda hasta cubrir el
 * cuadrado: la imagen pintada mide diámetro × proporción de ancho (3:2 → 1.5).
 * `sizes` declara ese ancho pintado, no el diámetro; si no, el navegador pide
 * un archivo 1.5 veces más estrecho de lo que necesita y el círculo se ve
 * blando. quality 85: aquí la calidad manda sobre los KB.
 */

/** Ancho ÷ alto de cada foto: 02 es 1000×714 y 09 es vertical (cubre a lo ancho). */
const PROPORCION: Record<string, number> = { "02": 1.4, "09": 1 }
const pintado = (c: Circulo, d: number) => Math.ceil(d * (PROPORCION[c.n] ?? 1.5))

type Circulo = {
  n: string
  /** Posición y diámetro por breakpoint (relativos a la sección). */
  cls: string
  /** Diámetro en móvil/tablet y en escritorio, para `sizes`. */
  movil?: number
  escritorio: number
  /** Encuadre dentro del círculo. */
  pos?: string
  dur: number
  delay: number
}

const CIRCULOS: Circulo[] = [
  // Visibles en todos los anchos (franjas en móvil/tablet).
  { n: "04", movil: 72, escritorio: 140, dur: 11, delay: -2, cls: "top-[40px] left-[6%] size-[72px] xl:top-[120px] xl:left-[calc(50%+200px)] xl:size-[140px]" },
  { n: "07", movil: 80, escritorio: 112, dur: 9, delay: -5, cls: "top-[24px] left-[42%] size-[80px] xl:top-[56px] xl:left-[calc(50%+420px)] xl:size-[112px]" },
  { n: "01", movil: 60, escritorio: 96, dur: 13, delay: -1, cls: "top-[64px] right-[6%] size-[60px] xl:top-[230px] xl:right-auto xl:left-[calc(50%+356px)] xl:size-[96px]" },
  { n: "05", movil: 64, escritorio: 80, pos: "60% 50%", dur: 10, delay: -7, cls: "bottom-[40px] left-[14%] size-[64px] xl:bottom-auto xl:top-[250px] xl:left-[calc(50%+500px)] xl:size-[80px]" },
  { n: "03", movil: 76, escritorio: 120, pos: "35% 50%", dur: 12, delay: -4, cls: "bottom-[24px] right-[14%] size-[76px] xl:bottom-auto xl:right-auto xl:top-[340px] xl:left-[calc(50%+226px)] xl:size-[120px]" },
  // Solo escritorio.
  { n: "02", escritorio: 72, pos: "60% 50%", dur: 8, delay: -3, cls: "hidden xl:block top-[384px] left-[calc(50%+400px)] size-[72px]" },
  { n: "08", escritorio: 64, dur: 14, delay: -6, cls: "hidden xl:block top-[432px] left-[calc(50%+520px)] size-[64px]" },
  { n: "09", escritorio: 88, dur: 10, delay: -8, cls: "hidden xl:block top-[500px] left-[calc(50%+296px)] size-[88px]" },
  { n: "10", escritorio: 104, pos: "40% 50%", dur: 12, delay: -9, cls: "hidden xl:block top-[520px] left-[calc(50%+440px)] size-[104px]" },
]

export default function FinalCTA() {
  return (
    <section
      id="contacto"
      className="relative overflow-x-clip bg-[#0A0A0A] text-white pt-36 pb-32 sm:pt-40 sm:pb-36 xl:py-28 border-t border-[#1A1A1A]"
    >
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
        {CIRCULOS.map((c) => (
          <span
            key={c.n}
            className={`flotar absolute rounded-full overflow-hidden bg-[#111] ring-1 ring-white/10 ${c.cls}`}
            style={{ "--flotar-dur": `${c.dur}s`, "--flotar-delay": `${c.delay}s` } as CSSProperties}
          >
            <Image
              src={`/imgs/circulos/circulo-${c.n}.webp`}
              alt=""
              fill
              loading="lazy"
              quality={85}
              sizes={c.movil ? `(min-width: 1280px) ${pintado(c, c.escritorio)}px, ${pintado(c, c.movil)}px` : `${pintado(c, c.escritorio)}px`}
              className="object-cover"
              style={c.pos ? { objectPosition: c.pos } : undefined}
            />
          </span>
        ))}
      </div>

      <div className="relative max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <h2 className="text-[1.75rem] sm:text-3xl lg:text-5xl font-bold leading-[1.1] max-w-2xl text-balance tracking-tight">
          ¿Empezamos?
        </h2>
        <p className="text-[#9E9E9E] text-base lg:text-lg mt-5 max-w-xl leading-relaxed">
          Si ya sabes qué necesitas, escríbenos y lo platicamos. Si todavía no
          lo tienes claro, el análisis te da un punto de partida en unos minutos.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-12 max-w-3xl">
          {/* Ruta 1 — no sabe qué necesita */}
          <div className="border border-[#4cfc0f]/40 bg-[#111] p-7 flex flex-col">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-[#4cfc0f]">
              No sé por dónde empezar
            </p>
            <p className="text-[#9E9E9E] text-sm mt-3 leading-relaxed flex-1">
              Contesta 5 pasos sobre tu negocio y recibe un diagnóstico con
              prioridades y un punto de partida de inversión.
            </p>
            <Link
              href="/analisis"
              className="group bg-[#4cfc0f] text-black font-bold px-6 py-3.5 text-sm inline-flex items-center justify-center gap-2.5 mt-6 transition-all hover:shadow-[0_0_24px_rgba(76,252,15,0.35)] active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              {CTA.analizar}
              <span className="transition-transform group-hover:translate-x-0.5" aria-hidden="true">→</span>
            </Link>
          </div>

          {/* Ruta 2 — ya sabe qué necesita */}
          <div className="border border-[#2A2A2A] p-7 flex flex-col">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-[#888]">
              Ya sé qué necesito
            </p>
            <p className="text-[#9E9E9E] text-sm mt-3 leading-relaxed flex-1">
              Cuéntanos qué tienes en mente y te decimos si podemos ayudarte y
              cómo.
            </p>
            <a
              href={getWhatsAppLink("hero")}
              target="_blank"
              rel="noopener noreferrer"
              className="border border-[#444] text-white font-semibold px-6 py-3.5 text-sm inline-flex items-center justify-center gap-2.5 mt-6 transition-colors hover:border-[#4cfc0f] hover:text-[#4cfc0f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4cfc0f]"
            >
              {CTA.whatsapp}
            </a>
          </div>
        </div>

        <p className="text-[#8A8A8A] text-sm mt-10">
          <Link
            href="/contacto"
            className="text-white hover:text-[#4cfc0f] transition-colors underline underline-offset-4"
          >
            Otras formas de contacto
          </Link>{" "}
          · {siteConfig.contact.hours} · {siteConfig.contact.city} ·{" "}
          <a
            href={`mailto:${siteConfig.contact.email}`}
            className="hover:text-white transition-colors underline underline-offset-4 inline-block py-1.5"
          >
            {siteConfig.contact.email}
          </a>
        </p>

        {/* Slogan aprobado (B4). */}
        <p className="text-[#4cfc0f] text-lg lg:text-xl font-semibold tracking-tight mt-8">
          Siempre contigo, siempre creciendo.
        </p>
      </div>
    </section>
  )
}
