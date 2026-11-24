import Link from "next/link"
import Image from "next/image"
import { siteConfig } from "@/lib/site-config"
import { getWhatsAppLink } from "@/lib/whatsapp"
import StackVisual from "@/components/sections/StackVisual"

/**
 * Mobile first: la columna de copy se diseña para 390px y se expande a dos
 * columnas hasta lg.
 *
 * El visual es propio de USERS (ver StackVisual). Antes eran capturas de Greek
 * Gym, lo que hacía que la marca del cliente dominara el primer viewport y que
 * USERS pareciera una agencia especializada en gimnasios. Greek Gym sigue
 * siendo protagonista, pero donde corresponde: en Casos y en su caso completo.
 */
export default function Hero() {
  return (
    <section className="relative bg-[#0A0A0A] overflow-hidden pt-24 pb-12 sm:pt-28 lg:pt-36 lg:pb-24">
      {/* PLAN_FOTOS_V1 · B1 (captura 1): foto de ambiente, muy oscurecida.
          Es decorativa (alt=""): da calidez de negocio local, no se presenta
          como proyecto ni cliente. La foto trae a la derecha la maqueta de un
          sitio ficticio (laptop, teléfono y tarjetas) que no debe leerse: en
          móvil el encuadre al 25 % la deja fuera; en escritorio la foto se
          amplía al 240 % del ancho anclada a la izquierda, así que solo se ven
          las artesanías. Sin parallax ni animación.
          El archivo es una versión de 960 px, con desenfoque leve y WebP 60
          (25 KB), sacada del original de _staging: bajo el overlay no se
          distingue del original de 1280 px (98 KB). Va con fetchPriority
          "low" porque el LCP es el párrafo, no la foto: con prioridad alta
          le quitaba ancho de banda al texto y el LCP simulado subía a 3.3 s. */}
      <div aria-hidden="true" className="absolute inset-y-0 left-0 w-full lg:w-[240%] pointer-events-none">
        <Image
          src="/imgs/hero/hero-negocio-local.webp"
          alt=""
          fill
          sizes="(min-width: 1024px) 240vw, 100vw"
          loading="eager"
          fetchPriority="low"
          className="object-cover object-[25%_center] lg:object-left select-none"
        />
      </div>
      {/* Overlay: parejo en móvil (el texto ocupa todo el ancho); en
          escritorio más oscuro detrás del texto que del lado del visual. El
          segundo degradado funde la foto con el negro en el borde inferior. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none bg-[#0A0A0A]/[0.88] lg:bg-transparent lg:bg-[linear-gradient(90deg,rgba(10,10,10,0.94)_0%,rgba(10,10,10,0.88)_42%,rgba(10,10,10,0.74)_100%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none bg-[linear-gradient(180deg,rgba(10,10,10,0)_55%,#0A0A0A_100%)]"
      />
      {/* Rejilla técnica, difuminada hacia abajo */}
      <div
        aria-hidden="true"
        className="grid-tech absolute inset-0 pointer-events-none"
        style={{
          maskImage: "radial-gradient(ellipse 90% 55% at 50% 0%, #000 30%, transparent 100%)",
          WebkitMaskImage: "radial-gradient(ellipse 90% 55% at 50% 0%, #000 30%, transparent 100%)",
        }}
      />
      {/* Resplandor de acento */}
      <div
        aria-hidden="true"
        className="absolute -top-40 left-1/2 -translate-x-1/2 w-[560px] lg:w-[720px] h-[300px] pointer-events-none opacity-[0.06]"
        style={{ background: "radial-gradient(ellipse at center, #4cfc0f 0%, transparent 70%)" }}
      />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-12 lg:gap-10 xl:gap-14 lg:items-center">
          {/* ── Copy ── */}
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-2 font-mono text-[10px] sm:text-[11px] tracking-[0.18em] uppercase text-[#8A8A8A] border border-[#252525] px-2.5 py-1.5">
              <span className="w-1.5 h-1.5 bg-[#4cfc0f]" aria-hidden="true" />
              Web, plataformas y apps · Negocios mexicanos
            </span>

            <h1 className="text-[1.85rem] leading-[1.12] sm:text-[2.6rem] lg:text-[3rem] xl:text-[3.4rem] font-bold text-white mt-5 lg:mt-6 text-balance tracking-tight">
              Tecnología web que{" "}
              <span className="text-[#4cfc0f]">trabaja para tu negocio</span>.
            </h1>

            <p className="text-[#9E9E9E] text-[15px] sm:text-base lg:text-lg mt-4 lg:mt-6 max-w-xl leading-relaxed">
              No solo un sitio que se ve bien: una web que resuelve algo para
              tus clientes y te deja un panel para administrarla.
            </p>

            {/* CTAs — a ancho completo en móvil */}
            <div className="flex flex-col sm:flex-row gap-3 mt-6 lg:mt-8">
              <Link
                href="/analisis"
                className="group bg-[#4cfc0f] text-black font-bold px-6 py-4 text-[15px] inline-flex items-center justify-center gap-2.5 transition-all hover:shadow-[0_0_32px_rgba(76,252,15,0.4)] active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Analizar mi negocio
                <span className="transition-transform group-hover:translate-x-0.5" aria-hidden="true">→</span>
              </Link>
              <a
                href={getWhatsAppLink("hero")}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-[#2E2E2E] text-white font-semibold px-6 py-4 text-[15px] inline-flex items-center justify-center gap-2.5 transition-colors hover:border-[#4cfc0f] hover:text-[#4cfc0f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4cfc0f]"
              >
                Hablar con nosotros
              </a>
            </div>

            {/* El precio se queda en el primer viewport a propósito: para el
                negocio al que le hablamos, saber que se puede empezar con una
                cifra entendible es una señal de acceso, no de barato. Lo que
                sí tiene que quedar claro en la misma línea es que arriba de
                Web Activa el precio depende del alcance. */}
            <p className="text-[13px] sm:text-sm text-[#8A8A8A] mt-5 lg:mt-6 max-w-md leading-relaxed flex flex-wrap items-baseline gap-x-2">
              <span className="font-mono text-white text-[13px] sm:text-sm">
                Web Activa desde {siteConfig.pricing.startingPriceLabel}
              </span>
              <span className="text-[#8A8A8A]" aria-hidden="true">|</span>
              <span>plataformas y apps según alcance</span>
            </p>
          </div>

          {/* ── Stack digital ── */}
          <div className="lg:col-span-7 mt-8 lg:mt-0">
            <StackVisual />
          </div>
        </div>
      </div>
    </section>
  )
}
