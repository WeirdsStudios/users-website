import Link from "next/link"
import Image from "next/image"
import { CASOS, PROJECT_STATUS_LABEL, tienePagina } from "@/lib/projects"
import { CTA } from "@/lib/cta"

/**
 * Prueba social.
 *
 * Los comentarios están editados a partir de experiencias reales de clientes,
 * no son transcripciones literales. Por eso NO van entre comillas: unas
 * comillas afirman que esas fueron las palabras exactas, y eso solo se puede
 * sostener con la aprobación del wording final. Se declara una vez, en una
 * línea, sin convertirlo en una nota legal.
 *
 * Las fotografías que había antes eran de stock y no correspondían a estas
 * personas. El avatar es el logo del negocio (imgs/clients), no una cara:
 * sin fotos de stock que parezcan los clientes.
 *
 * Tercera columna (C4): «Míralos funcionando», con los casos de estos dos
 * testimonios, su estado real y «Ver el caso →» si tienen página.
 *
 * Son dos y no tres: el tercero se atribuía a "Cliente de consultoría", que
 * no describe nada que USERS ofrezca hoy, y su contenido era genérico. Dos
 * testimonios verificables valen más que tres de los cuales uno no se sostiene.
 */
interface Testimonial {
  quote: string
  name: string
  company: string
  /** Caso en lib/projects. */
  slug: string
  logo: { src: string; alt: string; width: number; height: number; fondo: string; ajuste: string }
}

const testimonials: Testimonial[] = [
  {
    quote:
      "Administrábamos el gimnasio en tres lugares distintos: el sitio por un lado, los socios por otro y la caja aparte. Ahora es un solo sistema.",
    name: "Alexis N.",
    company: "Greek Gym · Puebla",
    slug: "greek-gym",
    logo: {
      src: "/imgs/clients/greekgym.webp",
      alt: "Logo de Greek Gym",
      width: 225,
      height: 225,
      fondo: "bg-[#0A0A0A]",
      ajuste: "object-cover",
    },
  },
  {
    /**
     * El texto anterior decía "recibir pedidos en línea". Las Frescas no tiene
     * tienda en línea: lo que se construyó es un cotizador. El testimonio
     * contradecía nuestra propia página del caso.
     */
    quote:
      "Antes casi toda cotización empezaba desde cero por mensaje. Ahora nuestros clientes revisan opciones y arman lo que necesitan antes de escribirnos.",
    name: "Mariana Lara",
    company: "Copropietaria · Las Frescas",
    slug: "las-frescas",
    logo: {
      src: "/imgs/clients/lasfrescas.webp",
      alt: "Logo de Las Frescas",
      width: 300,
      height: 240,
      fondo: "bg-white",
      ajuste: "object-contain p-1",
    },
  },
]

export default function Testimonials() {
  return (
    <section className="bg-white py-10 lg:py-16">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <h2 className="text-2xl lg:text-3xl font-bold text-[#0A0A0A]">
          Lo que dicen nuestros clientes
        </h2>
        <p className="text-[#6B6B6B] text-[13px] mt-2">
          Comentarios de clientes, editados para mayor claridad.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-8 mt-6 lg:mt-8">
          {testimonials.map((testimonial) => (
            <figure
              key={testimonial.name}
              className="border-t-2 border-[#0A0A0A] pt-6 flex flex-col lg:self-start"
            >
              <blockquote className="text-[#333] text-sm lg:text-[15px] leading-relaxed flex-1">
                {testimonial.quote}
              </blockquote>
              <figcaption className="flex items-center gap-3 mt-4">
                <span
                  className={`relative w-10 h-10 rounded-full overflow-hidden shrink-0 ring-1 ring-[#E2E2DE] ${testimonial.logo.fondo}`}
                >
                  <Image
                    src={testimonial.logo.src}
                    alt={testimonial.logo.alt}
                    fill
                    loading="lazy"
                    sizes="40px"
                    className={testimonial.logo.ajuste}
                  />
                </span>
                <span className="text-sm">
                  <span className="block text-[#0A0A0A] font-semibold">{testimonial.name}</span>
                  <span className="block text-[#6B6B6B] text-xs">{testimonial.company}</span>
                </span>
              </figcaption>
            </figure>
          ))}

          {/* Míralos funcionando */}
          <div className="md:col-span-2 lg:col-span-1 bg-[#0A0A0A] text-white p-5 lg:p-6">
            <p className="text-base font-bold">Míralos funcionando</p>
            <ul className="mt-3 divide-y divide-[#1F1F1F]">
              {testimonials.map((t) => {
                const caso = CASOS.find((c) => c.slug === t.slug)
                if (!caso) return null
                return (
                  <li key={caso.slug} className="py-3">
                    <p className="flex flex-wrap items-center gap-x-2 gap-y-1">
                      <span className="font-semibold">{caso.name}</span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-white border border-[#333] px-1.5 py-0.5">
                        {PROJECT_STATUS_LABEL[caso.status]}
                      </span>
                    </p>
                    <p className="text-[#B0B0B0] text-[13px] mt-1 leading-snug">{caso.lineaHome}</p>
                    {tienePagina(caso.slug) && (
                      <Link
                        href={`/proyectos/${caso.slug}`}
                        className="inline-flex items-center gap-2 min-h-11 text-sm font-semibold text-white border-b-2 border-[#4cfc0f] hover:text-[#4cfc0f] motion-safe:transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4cfc0f]"
                      >
                        {CTA.verCaso}
                        <span className="sr-only"> de {caso.name}</span>
                        <span aria-hidden="true">→</span>
                      </Link>
                    )}
                  </li>
                )
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
