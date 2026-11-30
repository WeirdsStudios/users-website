import Link from "next/link"
import { getImageProps } from "next/image"
import { siteConfig } from "@/lib/site-config"
import { getWhatsAppLink } from "@/lib/whatsapp"
import { CTA } from "@/lib/cta"

/**
 * PLAN_FOTOS_V1 · B1c (captura 1): la foto del Hero es una laptop con los
 * módulos que hacemos (sitio, cotizador, carrito, reservas) en una tienda de
 * artesanías. Se usa completa, sin recortar, voltear ni desenfocar.
 * Decorativa (alt=""): ilustra el tipo de trabajo; no es un cliente real.
 *
 * Dos layouts:
 *   · < 1280: la foto a todo el ancho, justo bajo el header, fundida con el
 *     negro por abajo; debajo, el texto sobre negro. En 1024 el texto
 *     necesitaría ~48 % del ancho para ir al lado de la foto, así que también
 *     se apila. Altura máxima (QA fase D): en pantallas anchas y bajas
 *     (1024×900, 1024×768) la foto 3:2 entera empujaba el H1 y los botones
 *     fuera del primer pantallazo. Se limita a lo que deje libre el texto
 *     (100svh − 26rem, ~el alto del bloque de texto y el header) y nunca a
 *     más de 58svh ni a menos de 12rem; el recorte (object-cover) se centra
 *     en la laptop y las tarjetas. En teléfonos en vertical y en 768×1024 el
 *     tope no llega a actuar: la foto se ve entera, como antes.
 *   · ≥ 1280: la foto es el fondo, desde el 10 % izquierdo hasta el borde
 *     derecho, y un degradado oscurece solo el lado del texto. Empezar en el
 *     10 % deja la tarjeta «Cotiza tu proyecto» fuera del degradado.
 *
 * Calidad: fuente original sin recomprimir, en AVIF (next.config).
 *   · ≥ 640: calidad 85. En escritorio se pide siempre la de 1536 px, su
 *     ancho real: hasta pantallas de ~1700 px se muestra a 1536 px o menos
 *     (en 1440, a 1296), así que no se estira.
 *   · < 640: calidad 75 y como máximo 750 px de ancho (~25–30 KB); en un
 *     teléfono la diferencia con 1200 px no se ve y pesa la mitad.
 * La foto es el elemento LCP: fetchPriority "high" (preload no se combina
 * con fetchPriority, según la documentación de next/image).
 *
 * Teléfono (< 640, C11b): la foto es una franja de alto fijo según la
 * pantalla, clamp(8.5rem, 100svh − 31rem, 13.5rem) —136 a 216 px—, recortada
 * sobre la laptop y las tarjetas. Con espacios y botones un poco más
 * compactos, el título, las dos CTAs y el precio caben sin scroll desde
 * 375×667 y quedan por encima de los dos flotantes (ayuda y WhatsApp, ~68 px
 * desde abajo). pb-24 reserva ese espacio al final del hero. Desde sm todo
 * vuelve a los valores anteriores: tableta y escritorio no cambian.
 */
const FOTO = {
  src: "/imgs/hero/hero-laptop-original.webp",
  alt: "",
  width: 1536,
  height: 1024,
  loading: "eager",
  fetchPriority: "high",
} as const
const {
  props: { srcSet: srcGrande, sizes: sizesGrande },
} = getImageProps({ ...FOTO, quality: 85, sizes: "(min-width: 1280px) 1536px, 100vw" })
const {
  props: { srcSet: srcMovilCompleto, ...fotoMovil },
} = getImageProps({ ...FOTO, quality: 75, sizes: "100vw" })
// Solo los anchos ≤ 750 px: el navegador no pide más aunque la pantalla
// tenga DPR 3. Se filtra en el servidor; no añade JS.
const srcMovil = srcMovilCompleto
  ?.split(", ")
  .filter((c) => Number(c.match(/ (\d+)w$/)?.[1]) <= 750)
  .join(", ")

export default function Hero() {
  return (
    <section className="relative isolate bg-[#0A0A0A] overflow-hidden pt-16 pb-24 sm:pb-16 lg:pt-20 flex flex-col xl:flex-row xl:items-center xl:min-h-[820px] xl:pt-28 xl:pb-16">
      {/* Foto: arriba del texto (< 1280) o de fondo (≥ 1280). El 3:2 queda
          reservado (aspect-ratio y width/height), así que no hay CLS. Sin
          animación. */}
      <div className="relative xl:absolute xl:inset-y-0 xl:right-0 xl:left-[10%] xl:-z-10">
        <picture>
          <source media="(min-width: 640px)" srcSet={srcGrande} sizes={sizesGrande} />
          <img
            {...fotoMovil}
            alt=""
            srcSet={srcMovil}
            className="block w-full h-[clamp(7rem,calc(100svh_-_37rem),13.5rem)] object-cover object-[50%_64%] sm:h-auto sm:aspect-[3/2] sm:max-h-[max(12rem,min(58svh,calc(100svh_-_26rem)))] sm:object-[50%_70%] select-none pointer-events-none xl:max-h-none xl:h-full xl:aspect-auto xl:object-[70%_60%]"
          />
        </picture>
        {/* Fundido con el negro en el borde inferior (layout apilado): el
            texto empieza sobre negro limpio. */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-[18%] pointer-events-none bg-[linear-gradient(0deg,#0A0A0A_0%,rgba(10,10,10,0)_100%)] xl:hidden"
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

      <div className="relative w-full max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 mt-4 sm:mt-6 xl:mt-0">
        {/* ── Copy ── En escritorio cabe en ~40 % del ancho. */}
        <div className="max-w-xl xl:max-w-[30rem]">
          <span className="inline-flex items-center gap-2 font-mono text-[9px] sm:text-[11px] tracking-[0.12em] sm:tracking-[0.18em] uppercase text-[#8A8A8A] border border-[#252525] px-2 py-1 sm:px-2.5 sm:py-1.5">
            <span className="w-1.5 h-1.5 bg-[#4cfc0f]" aria-hidden="true" />
            Sitios web, plataformas y software para PyMEs
          </span>

          <h1 className="text-[1.85rem] leading-[1.12] sm:text-[2.6rem] lg:text-[3rem] xl:text-[3.4rem] font-bold text-white mt-4 sm:mt-5 lg:mt-6 text-balance tracking-tight">
            Que tu página web también{" "}
            <span className="text-[#4cfc0f]">trabaje por tu negocio</span>
          </h1>

          <p className="text-[#9E9E9E] text-[15px] sm:text-base lg:text-lg mt-3 sm:mt-4 lg:mt-6 max-w-xl leading-relaxed">
            Tus clientes cotizan, compran o reservan ahí mismo, y tú lo
            administras todo desde tu propio panel.
          </p>

          {/* CTAs — a ancho completo en móvil. Sin cortes de línea: si no
              caben lado a lado, el segundo baja completo. */}
          <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 mt-4 sm:mt-6 lg:mt-8">
            <Link
              href="/analisis"
              className="group whitespace-nowrap bg-[#4cfc0f] text-black font-bold px-6 py-3 sm:py-4 text-[15px] inline-flex items-center justify-center gap-2.5 transition-all hover:shadow-[0_0_32px_rgba(76,252,15,0.4)] active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              {CTA.analizar}
              <span className="transition-transform group-hover:translate-x-0.5" aria-hidden="true">→</span>
            </Link>
            <a
              href={getWhatsAppLink("hero")}
              target="_blank"
              rel="noopener noreferrer"
              className="whitespace-nowrap border border-[#2E2E2E] text-white font-semibold px-6 py-3 sm:py-4 text-[15px] inline-flex items-center justify-center gap-2.5 transition-colors hover:border-[#4cfc0f] hover:text-[#4cfc0f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4cfc0f]"
            >
              {CTA.whatsapp}
            </a>
          </div>

          {/* El precio se queda en el primer viewport a propósito: para el
              negocio al que le hablamos, saber que se puede empezar con una
              cifra entendible es una señal de acceso, no de barato. Junto al
              precio, cómo se paga (COPY_DECK_V2 §2.1): monto y porcentajes
              salen de siteConfig. */}
          <p className="text-[13px] sm:text-[15px] text-[#B0B0B0] mt-3 sm:mt-5 lg:mt-6 max-w-md leading-relaxed">
            <strong className="text-white font-semibold">
              Desde {siteConfig.pricing.offerLabelIva("sitio-funcional")}.
            </strong>{" "}
            Pagas {siteConfig.terms.payment.upfront}% al iniciar y el{" "}
            {siteConfig.terms.payment.onDelivery}% final hasta que apruebas el resultado.
          </p>
          {/* Prueba en el primer pantallazo (plan V1, fase 2): casos reales. */}
          <p className="text-[12px] sm:text-[13px] text-[#8A8A8A] mt-2 max-w-md leading-relaxed">
            Funcionando en{" "}
            <Link href="/proyectos/greek-gym" className="text-white underline decoration-[#4cfc0f]/60 underline-offset-[3px] hover:text-[#4cfc0f] py-1 inline-block">
              Greek Gym
            </Link>{" "}
            (Puebla, 3 sucursales) y{" "}
            <Link href="/proyectos/las-frescas" className="text-white underline decoration-[#4cfc0f]/60 underline-offset-[3px] hover:text-[#4cfc0f] py-1 inline-block">
              Las Frescas
            </Link>
            .
          </p>
        </div>
      </div>
    </section>
  )
}
