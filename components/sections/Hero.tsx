import Link from "next/link"
import { getImageProps } from "next/image"
import { siteConfig } from "@/lib/site-config"
import { getWhatsAppLink } from "@/lib/whatsapp"
import StackVisual from "@/components/sections/StackVisual"

/**
 * PLAN_FOTOS_V1 · B1/B1b (captura 1): foto de ambiente detrás del Hero.
 * Decorativa (alt=""): da calidez de negocio local; no se presenta como
 * proyecto ni cliente.
 *
 * La foto original (_staging/users-fotos/hero-negocio-local.webp) trae a la
 * derecha la maqueta de un sitio ficticio que no debe leerse. Por eso se usan
 * tres recortes de la parte izquierda, la de las artesanías, y ninguno incluye
 * la maqueta:
 *   · móvil (< 640): x 120–450, alto completo, reducido a 250 px (WebP 55).
 *     Pesa ~19 KB servida: con 23 KB el LCP simulado subía de 3.09 a 3.17 s.
 *   · tablet (640–1023): x 0–550, alto completo.
 *   · escritorio (≥ 1024): x 0–420 unido a su reflejo (840×500). La zona de
 *     artesanías es tan angosta que, estirada a 1440, se veía borrosa (×2.6);
 *     con el reflejo la ampliación es ×1.7.
 *
 * fetchPriority "low": el LCP es el texto, no la foto; con prioridad alta le
 * quitaba ancho de banda y el LCP simulado subía a 3.3 s.
 */
// Con width/height y sin `sizes`, getImageProps genera solo 1x y 2x: los
// recortes miden menos de 900 px, así que más tamaños serían el mismo archivo.
const FOTO = { alt: "", loading: "eager", fetchPriority: "low" } as const
const {
  props: { srcSet: srcEscritorio },
} = getImageProps({ ...FOTO, width: 840, height: 500, src: "/imgs/hero/hero-artesanias-escritorio.webp" })
const {
  props: { srcSet: srcTablet },
} = getImageProps({ ...FOTO, width: 550, height: 853, src: "/imgs/hero/hero-artesanias-tablet.webp" })
const {
  props: { srcSet: srcMovil, ...foto },
} = getImageProps({ ...FOTO, width: 250, height: 646, src: "/imgs/hero/hero-artesanias-movil.webp" })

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
      {/* Foto de ambiente (ver FOTO arriba). Sin parallax ni animación. */}
      {/* getImageProps genera los mismos srcSet optimizados que <Image>; el
          <img> va a mano porque <Image> no admite <picture>. */}
      <picture className="pointer-events-none">
        <source media="(min-width: 1024px)" srcSet={srcEscritorio} />
        <source media="(min-width: 640px)" srcSet={srcTablet} />
        <img
          {...foto}
          alt=""
          srcSet={srcMovil}
          className="absolute inset-0 h-full w-full object-cover object-top select-none"
        />
      </picture>
      {/* Overlay base: ligero para que la foto se note (≈ 55 % visible en
          móvil y tablet; en escritorio de 40 % a 62 % de izquierda a derecha).
          El oscurecimiento fuerte va anclado al texto, en las columnas de
          abajo, y así sigue al contenido en cualquier ancho. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none bg-[#0A0A0A]/45 lg:bg-transparent lg:bg-[linear-gradient(90deg,rgba(10,10,10,0.6)_0%,rgba(10,10,10,0.4)_55%,rgba(10,10,10,0.38)_100%)]"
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
          {/* ── Copy ── Halo oscuro detrás del texto (74 %, con sombra
              difuminada para que no se vea como caja): los grises pequeños
              necesitan un fondo casi negro para AA. */}
          <div className="lg:col-span-5 relative isolate before:absolute before:-inset-x-4 before:-inset-y-7 before:-z-10 before:pointer-events-none before:bg-[#0A0A0A]/[0.74] before:shadow-[0_0_48px_32px_rgba(10,10,10,0.74)]">
            <span className="inline-flex items-center gap-2 font-mono text-[10px] sm:text-[11px] tracking-[0.18em] uppercase text-[#8A8A8A] border border-[#252525] px-2.5 py-1.5">
              <span className="w-1.5 h-1.5 bg-[#4cfc0f]" aria-hidden="true" />
              Web, plataformas y apps · Negocios mexicanos
            </span>

            <h1 className="text-[1.85rem] leading-[1.12] sm:text-[2.6rem] lg:text-[3rem] xl:text-[3.4rem] font-bold text-white mt-5 lg:mt-6 text-balance tracking-tight">
              Tecnología web que{" "}
              <span className="text-[#4cfc0f]">trabaja para tu negocio</span>.
            </h1>

            <p className="text-[#9E9E9E] text-[15px] sm:text-base lg:text-lg mt-4 lg:mt-6 max-w-xl leading-relaxed">
              Creamos sitios web que ayudan a vender más y operar mejor.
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
          {/* Fondo oscuro (90 %) para el bloque: sus paneles ya lo tenían, pero
              etiquetas, chips y leyenda iban directo sobre el fondo del Hero
              y con la foto visible no llegaban a AA. */}
          <div className="lg:col-span-7 mt-8 lg:mt-0 relative isolate before:absolute before:-inset-2.5 before:-z-10 before:pointer-events-none before:bg-[#0A0A0A]/90 before:shadow-[0_0_32px_12px_rgba(10,10,10,0.55)]">
            <StackVisual />
          </div>
        </div>
      </div>
    </section>
  )
}
