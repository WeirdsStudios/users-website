import Link from "next/link"
import Image from "next/image"

/**
 * Quién responde por el proyecto.
 *
 * QUÉ PASÓ ANTES
 * Esta sección presentaba cinco personas y una promesa de varias disciplinas
 * sentadas en la misma mesa. El 8 de septiembre se editó tres veces seguidas:
 *   · 094b5c1 — dejó el roster en una sola persona (Haza Munguía).
 *   · aa99b5f — vació antetítulo, título y texto, porque hablaban de un equipo
 *               que ya no correspondía al roster de una persona.
 *   · 1e90298 — intentó comentar la sección entera para ocultarla. Los
 *               comentarios de bloque no se anidan: el que abrió en la línea 13
 *               se cerró en el primer delimitador que encontró, se comió el
 *               `export default` y dejó una llave sin cerrar. El build quedó
 *               roto y producción se quedó sirviendo la versión anterior, con
 *               un encabezado vacío en la home.
 *
 * QUÉ SE HACE AHORA
 * Se respeta la decisión que el historial muestra —una sola persona— y se le da
 * una sección propia en vez de una celda suelta dentro de una retícula pensada
 * para seis. No se reponen las otras cuatro personas: no consta que sigan
 * formando parte de USERS, y afirmarlo sería exactamente el tipo de promesa que
 * el resto del sitio evita.
 *
 * QUÉ SE PUEDE AFIRMAR
 * Solo lo verificable: el nombre público, el rol y la frase de enfoque que ya
 * venían del propio archivo. Sin años de experiencia, sin biografía, sin
 * certificaciones. La línea de colaboradores es la redacción aprobada en
 * PLAN_FOTOS_V1 · B3: sin "equipo", sin "empleados" y sin cifras de personas.
 *
 * IMAGEN (B3)
 * Ilustración generada con IA que muestra a Haza: lleva el pie visible
 * «Imágenes generadas con IA» y un alt que no la presenta como fotografía.
 * Móvil/tablet: la foto primero, a todo el ancho y sin recorte (3:2); en
 * escritorio, a la derecha sobre la tarjeta. Bajo el pliegue: lazy.
 */

/**
 * La ilustración con su pie. Se comparte con /nosotros (QA fase D), donde
 * sustituye al avatar de iniciales: misma imagen, mismo pie y mismo alt en
 * las dos páginas. En móvil/tablet sale a sangre (márgenes negativos del
 * contenedor de 5/6 de padding); desde lg, dentro de su columna de 5/12.
 */
export function QuienRespondeFoto({ className = "" }: { className?: string }) {
  return (
    <figure className={`-mx-5 sm:-mx-6 lg:mx-0 ${className}`}>
      <Image
        src="/imgs/team/quien-responde-haza.webp"
        alt="Ilustración de Haza Munguía, fundador de USERS, trabajando con negocios"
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

const FOUNDER = {
  name: "Haza Munguía",
  role: "Estrategia y desarrollo",
  focus: "Traduce el problema del negocio en qué se construye y en qué orden.",
}

export default function Equipo() {
  return (
    <section
      id="equipo"
      aria-labelledby="equipo-titulo"
      className="bg-[#0A0A0A] text-white py-12 lg:py-20 border-t border-[#1A1A1A]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        {/* Orden del DOM = orden en móvil: foto, texto, tarjeta. En escritorio
            el texto ocupa la columna izquierda en las dos filas. */}
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-x-10 xl:gap-x-14 lg:gap-y-6">
          {/* ── La foto ── */}
          <QuienRespondeFoto className="lg:col-start-8 lg:col-span-5 lg:row-start-1" />

          {/* ── Narrativa ── */}
          <div className="lg:col-span-7 lg:col-start-1 lg:row-start-1 lg:row-span-2 lg:self-center">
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
              Trabajo con colaboradores especialistas en diseño, mercadotecnia y
              desarrollo, según lo que necesite tu proyecto.
            </p>
          </div>

          {/* ── La persona ──
              Bloque propio y no una celda de retícula: una sola tarjeta dentro
              de una rejilla de seis se lee como si faltaran cinco. */}
          <div className="lg:col-start-8 lg:col-span-5 lg:row-start-2">
            <article className="bg-[#0E0E0E] border border-[#1F1F1F] p-5 sm:p-6 lg:p-7">
              <h3 className="text-lg sm:text-xl font-bold leading-tight">
                {FOUNDER.name}
              </h3>
              <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#4cfc0f] mt-2 leading-relaxed">
                {FOUNDER.role}
              </p>
              <p className="text-[#B0B0B0] text-sm mt-3 leading-relaxed">
                {FOUNDER.focus}
              </p>

              {/* La home mantiene la señal de confianza compacta; la página
                  completa vive en /nosotros. No se duplica aquí. */}
              <Link
                href="/nosotros"
                className="inline-block mt-5 font-mono text-[11px] uppercase tracking-[0.08em] sm:tracking-[0.12em] text-[#4cfc0f] hover:underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4cfc0f]"
              >
                {/* En una línea desde 390; si no cabe (360), la flecha se queda
                    pegada a la última palabra en vez de irse sola a la derecha. */}
                Cómo trabajamos y en qué condiciones{"\u00a0"}
                <span aria-hidden="true">→</span>
              </Link>
            </article>
          </div>
        </div>
      </div>
    </section>
  )
}
