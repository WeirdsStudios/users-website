import Image from "next/image"
import { getWhatsAppLink } from "@/lib/whatsapp"
import { CTA } from "@/lib/cta"
import { EQUIPO_EXPERIENCIA, EQUIPO_FORMULA, EXPERTOS } from "@/lib/expertos"
import { Palette, Megaphone, Workflow, Layers, Server, type LucideIcon } from "lucide-react"

/** Icono por especialidad, en el orden de EXPERTOS (C4). Decorativos. */
const ICONOS_EXPERTOS: LucideIcon[] = [Palette, Megaphone, Workflow, Layers, Server]

/**
 * Quién lo construye (COPY_DECK_V2 §2.10).
 *
 * H2 y primer párrafo se quedan. Sale la tarjeta con nombre (el sitio no usa
 * nombres de personas, §1) y entran la fórmula del equipo, la experiencia
 * combinada —una sola vez, arriba de la fila— y «Los expertos que nos
 * acompañan»: cinco tarjetas de texto, sin nombres ni fotos (§14). Los textos
 * viven en lib/expertos para que /nosotros y /consultoria digan lo mismo.
 *
 * HISTORIA: en septiembre la sección quedó reducida a una sola persona y un
 * intento de ocultarla rompió el build (094b5c1, aa99b5f, 1e90298). La
 * versión actual no lista personas, solo especialidades reales.
 *
 * IMAGEN (PLAN_FOTOS_V1 · B3): ilustración generada con IA, con el pie
 * visible «Imágenes generadas con IA» y un alt que no la presenta como
 * fotografía. Móvil/tablet: la imagen primero, a todo el ancho (3:2); en
 * escritorio, a la derecha. Bajo el pliegue: lazy.
 */

/**
 * La ilustración con su pie. Se comparte con /nosotros (QA fase D): misma
 * imagen, mismo pie y mismo alt en las dos páginas. En móvil/tablet sale a
 * sangre (márgenes negativos del contenedor de 5/6 de padding); desde lg,
 * dentro de su columna de 5/12.
 */
export function QuienRespondeFoto({ className = "" }: { className?: string }) {
  return (
    <figure className={`-mx-5 sm:-mx-6 lg:mx-0 ${className}`}>
      <Image
        src="/imgs/team/quien-responde-haza.webp"
        alt="Ilustración de un experto de USERS trabajando con negocios"
        width={1536}
        height={1024}
        loading="lazy"
        quality={85}
        sizes="(min-width: 1280px) 480px, (min-width: 1024px) 40vw, 100vw"
        className="block w-full h-auto lg:border lg:border-[#1F1F1F]"
      />
      <figcaption className="font-mono text-[11px] tracking-[0.04em] text-[#B0B0B0] mt-2 px-5 sm:px-6 lg:px-0">
        Imágenes generadas con IA
      </figcaption>
    </figure>
  )
}

export default function Equipo() {
  return (
    <section
      id="equipo"
      aria-labelledby="equipo-titulo"
      className="bg-[#0A0A0A] text-white py-12 lg:py-20 border-t border-[#1A1A1A]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        {/* Orden del DOM = orden en móvil: imagen y después texto. */}
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-x-10 xl:gap-x-14">
          <QuienRespondeFoto className="lg:col-start-8 lg:col-span-5 lg:row-start-1" />

          <div className="lg:col-span-7 lg:col-start-1 lg:row-start-1 lg:self-center">
            <span className="font-mono text-[10px] sm:text-[11px] tracking-[0.18em] uppercase text-[#4cfc0f]">
              Quién responde por tu proyecto
            </span>
            <h2
              id="equipo-titulo"
              className="text-[1.6rem] sm:text-3xl lg:text-[2.5rem] font-bold leading-[1.15] mt-3 text-balance tracking-tight"
            >
              Hablas directamente con quien lo construye
            </h2>
            <p className="text-[#B0B0B0] text-[15px] lg:text-lg mt-4 leading-relaxed max-w-xl">
              No hay un vendedor que promete y alguien más que después
              interpreta. La persona que entiende tu negocio es la misma que
              define qué se construye y responde por la entrega.
            </p>
            <p className="text-[#B0B0B0] text-[15px] lg:text-lg mt-3 leading-relaxed max-w-xl">
              {EQUIPO_FORMULA}
            </p>
            <a
              href={getWhatsAppLink("default")}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 w-full sm:w-auto border border-[#2E2E2E] text-white font-semibold px-6 py-4 text-[15px] inline-flex items-center justify-center gap-2.5 transition-colors hover:border-[#4cfc0f] hover:text-[#4cfc0f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4cfc0f]"
            >
              {CTA.experto}
            </a>
          </div>
        </div>

        {/* ── Los expertos que nos acompañan ── */}
        <div className="mt-12 lg:mt-16">
          <h3 className="font-mono text-[10px] sm:text-[11px] tracking-[0.18em] uppercase text-[#8A8A8A]">
            Los expertos que nos acompañan
          </h3>
          <p className="text-white text-[15px] lg:text-base font-semibold mt-3 max-w-3xl leading-relaxed">
            {EQUIPO_EXPERIENCIA}
          </p>
          <ul className="grid sm:grid-cols-2 lg:grid-cols-5 gap-px bg-[#1F1F1F] border border-[#1F1F1F] mt-6">
            {EXPERTOS.map((e, i) => {
              const Icono = ICONOS_EXPERTOS[i] ?? Layers
              return (
                <li key={e.especialidad} className="bg-[#0E0E0E] p-5 lg:p-6">
                  <span
                    aria-hidden="true"
                    className="flex items-center justify-center size-10 rounded-full border border-[#4cfc0f]/40 text-[#4cfc0f] mb-4"
                  >
                    <Icono className="size-[18px]" strokeWidth={1.75} />
                  </span>
                  <p className="text-[15px] font-bold leading-snug text-white">{e.especialidad}</p>
                  <p className="text-[#B0B0B0] text-sm mt-2 leading-relaxed">{e.linea}</p>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}
