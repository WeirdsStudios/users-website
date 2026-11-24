import Link from "next/link"
import Image from "next/image"
import { siteConfig } from "@/lib/site-config"
import { getWhatsAppLink } from "@/lib/whatsapp"

/**
 * PLAN_FOTOS_V1 · B1c (captura 1): la foto del Hero es una laptop con los
 * módulos que hacemos (sitio, cotizador, carrito, reservas) en una tienda de
 * artesanías. Se usa completa, sin recortar, voltear ni desenfocar.
 * Decorativa (alt=""): ilustra el tipo de trabajo; no es un cliente real.
 *
 * Dos layouts:
 *   · < 1280: texto arriba sobre negro y, debajo, la foto entera a todo el
 *     ancho, fundida con el negro por arriba. En 1024 el texto necesitaría
 *     ~48 % del ancho para ir al lado de la foto, así que también se apila.
 *   · ≥ 1280: la foto es el fondo, desde el 10 % izquierdo hasta el borde
 *     derecho, y un degradado oscurece solo el lado del texto. Empezar en el
 *     10 % deja la tarjeta «Cotiza tu proyecto» fuera del degradado.
 *
 * Calidad (B1d): fuente original sin recomprimir, servida en AVIF a calidad
 * 85 (el optimizador la pasa a ~53 de AVIF). En escritorio se pide siempre
 * la de 1536 px, su ancho real: hasta pantallas de ~1700 px se muestra a
 * 1536 px o menos (en 1440, a 1296), así que no se estira. WebP 80 a 1536 px
 * pesaba 240 KB; AVIF 85, 135 KB con el mismo detalle. La foto es el
 * elemento LCP: fetchPriority "high" (preload no se combina con
 * fetchPriority, según la documentación de next/image).
 */
export default function Hero() {
  return (
    <section className="relative isolate bg-[#0A0A0A] overflow-hidden pt-24 sm:pt-28 flex flex-col xl:flex-row xl:items-center xl:min-h-[820px] xl:pt-28 xl:pb-16">
      {/* Foto: en el flujo debajo del texto (< 1280) o de fondo (≥ 1280).
          width/height reservan el 3:2, así que no hay CLS. Sin animación. */}
      <div className="relative order-last mt-10 sm:mt-12 xl:absolute xl:inset-y-0 xl:right-0 xl:left-[10%] xl:mt-0 xl:-z-10">
        <Image
          src="/imgs/hero/hero-laptop-original.webp"
          alt=""
          width={1536}
          height={1024}
          quality={85}
          sizes="(min-width: 1280px) 1536px, 100vw"
          loading="eager"
          fetchPriority="high"
          className="block w-full h-auto select-none pointer-events-none xl:h-full xl:object-cover xl:object-[70%_60%]"
        />
        {/* Fundido con el negro en el borde superior (layout apilado) */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-1/3 pointer-events-none bg-[linear-gradient(180deg,#0A0A0A_0%,rgba(10,10,10,0)_100%)] xl:hidden"
        />
      </div>
      {/* Escritorio: oscuro detrás del texto (izquierda) y casi nada a la
          derecha, para que la laptop se vea brillante. Arriba, una franja
          ligera para el menú. */}
      <div
        aria-hidden="true"
        className="hidden xl:block absolute inset-0 -z-10 pointer-events-none bg-[linear-gradient(180deg,rgba(10,10,10,0.7)_0px,rgba(10,10,10,0)_150px),linear-gradient(90deg,#0A0A0A_0%,rgba(10,10,10,0.9)_12%,rgba(10,10,10,0.88)_40%,rgba(10,10,10,0.08)_50%,rgba(10,10,10,0)_60%)]"
      />
      {/* Rejilla técnica, difuminada hacia abajo */}
      <div
        aria-hidden="true"
        className="grid-tech absolute inset-0 -z-10 pointer-events-none opacity-70"
        style={{
          maskImage: "radial-gradient(ellipse 90% 55% at 50% 0%, #000 30%, transparent 100%)",
          WebkitMaskImage: "radial-gradient(ellipse 90% 55% at 50% 0%, #000 30%, transparent 100%)",
        }}
      />
      {/* Resplandor de acento */}
      <div
        aria-hidden="true"
        className="absolute -top-40 left-1/2 -z-10 -translate-x-1/2 w-[560px] lg:w-[720px] h-[300px] pointer-events-none opacity-[0.06]"
        style={{ background: "radial-gradient(ellipse at center, #4cfc0f 0%, transparent 70%)" }}
      />

      <div className="relative w-full max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        {/* ── Copy ── En escritorio cabe en ~40 % del ancho. */}
        <div className="max-w-xl xl:max-w-[30rem]">
          <span className="inline-flex items-center gap-2 font-mono text-[10px] sm:text-[11px] tracking-[0.18em] uppercase text-[#8A8A8A] border border-[#252525] px-2.5 py-1.5">
            <span className="w-1.5 h-1.5 bg-[#4cfc0f]" aria-hidden="true" />
            Web, plataformas y apps · Negocios mexicanos
          </span>

          <h1 className="text-[1.85rem] leading-[1.12] sm:text-[2.6rem] lg:text-[3rem] xl:text-[3.4rem] font-bold text-white mt-5 lg:mt-6 text-balance tracking-tight">
            Tecnología para{" "}
            <span className="text-[#4cfc0f]">vender más y operar mejor</span>
          </h1>

          <p className="text-[#9E9E9E] text-[15px] sm:text-base lg:text-lg mt-4 lg:mt-6 max-w-xl leading-relaxed">
            Sitios web y apps que trabajan para tu negocio.
          </p>

          {/* CTAs — a ancho completo en móvil. Sin cortes de línea: si no
              caben lado a lado, el segundo baja completo. */}
          <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 mt-6 lg:mt-8">
            <Link
              href="/analisis"
              className="group whitespace-nowrap bg-[#4cfc0f] text-black font-bold px-6 py-4 text-[15px] inline-flex items-center justify-center gap-2.5 transition-all hover:shadow-[0_0_32px_rgba(76,252,15,0.4)] active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Analizar mi negocio
              <span className="transition-transform group-hover:translate-x-0.5" aria-hidden="true">→</span>
            </Link>
            <a
              href={getWhatsAppLink("hero")}
              target="_blank"
              rel="noopener noreferrer"
              className="whitespace-nowrap border border-[#2E2E2E] text-white font-semibold px-6 py-4 text-[15px] inline-flex items-center justify-center gap-2.5 transition-colors hover:border-[#4cfc0f] hover:text-[#4cfc0f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4cfc0f]"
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
      </div>
    </section>
  )
}
