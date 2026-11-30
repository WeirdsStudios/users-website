import type { ReactNode } from "react"
import { siteConfig } from "@/lib/site-config"

/**
 * Fusiona tres secciones que en la Fase 3 vivían separadas y repetían ideas:
 * Proceso (5 pasos), Diferenciadores (4 decisiones) y Capacidades (5
 * disciplinas). Juntas ocupaban ~2.640 px en móvil para decir tres veces
 * "entendemos el negocio antes de construir".
 *
 * Ahora el proceso lleva el peso —es lo que el cliente realmente quiere saber:
 * qué va a pasar— y las disciplinas quedan como una tira de apoyo al final.
 *
 * PLAN_FOTOS_V1 · A3 (captura 6): los pasos pasan de lista de párrafos a un
 * flujo con nodos y conector (vertical en móvil, horizontal desde lg). Cada
 * paso: número, ícono, título, una línea y "Recibes" solo donde el texto
 * anterior ya decía qué recibe el cliente (pasos 2, 3 y 4). Todo es HTML,
 * CSS y SVG renderizado en el servidor: no agrega JavaScript al navegador.
 * También lo usa /nosotros.
 */

/**
 * Trazos de Lucide (licencia ISC) copiados como SVG inline: messages-square,
 * pen-tool, code-xml, rocket y chart-line. No se importa lucide-react porque
 * sus íconos son componentes de cliente y, aun usados desde el servidor,
 * mandaban ~8 KB de JS a la home.
 */
const ICONOS = {
  entendemos: [
    "M16 10a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 14.286V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z",
    "M20 9a2 2 0 0 1 2 2v10.286a.71.71 0 0 1-1.212.502l-2.202-2.202A2 2 0 0 0 17.172 19H10a2 2 0 0 1-2-2v-1",
  ],
  disenamos: [
    "M15.707 21.293a1 1 0 0 1-1.414 0l-1.586-1.586a1 1 0 0 1 0-1.414l5.586-5.586a1 1 0 0 1 1.414 0l1.586 1.586a1 1 0 0 1 0 1.414z",
    "m18 13-1.375-6.874a1 1 0 0 0-.746-.776L3.235 2.028a1 1 0 0 0-1.207 1.207L5.35 15.879a1 1 0 0 0 .776.746L13 18",
    "m2.3 2.3 7.286 7.286",
    "M9 11a2 2 0 1 0 4 0a2 2 0 1 0-4 0",
  ],
  construimos: ["m18 16 4-4-4-4", "m6 8-4 4 4 4", "m14.5 4-5 16"],
  lanzamos: [
    "M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5",
    "M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09",
    "M9 12a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.4 22.4 0 0 1-4 2z",
    "M9 12H4s.55-3.03 2-4c1.62-1.08 5 .05 5 .05",
  ],
  seguimos: ["M3 3v16a2 2 0 0 0 2 2h16", "m19 9-5 5-4-4-3 3"],
}

const pasos: { n: string; title: string; icon: string[]; linea: string; recibes?: string }[] = [
  {
    n: "01",
    title: "Entendemos",
    icon: ICONOS.entendemos,
    linea: "Platicamos de tu negocio antes de proponer nada.",
  },
  {
    n: "02",
    title: "Diseñamos",
    icon: ICONOS.disenamos,
    linea: `Ves el diseño antes de que se programe (${siteConfig.terms.revisionRounds} rondas incluidas).`,
    recibes: "estructura y flujo para revisar y ajustar.",
  },
  {
    n: "03",
    title: "Construimos",
    icon: ICONOS.construimos,
    linea: "Avanzamos por partes y ves cada avance.",
    recibes: "avances visibles del proyecto.",
  },
  {
    n: "04",
    title: "Lanzamos",
    icon: ICONOS.lanzamos,
    linea: "Publicamos con dominio y hosting; apruebas antes del pago final.",
    recibes: "el proyecto publicado y cómo usarlo.",
  },
  {
    n: "05",
    title: "Seguimos",
    icon: ICONOS.seguimos,
    linea: "Medimos qué funciona y ajustamos.",
  },
]

const T = siteConfig.terms.timelines

const disciplinas = [
  "Estrategia de negocio",
  "Diseño de producto y UX",
  "Desarrollo web y de software",
  "Servidores y seguridad",
  "Identidad visual",
  "SEO y medición",
]

/**
 * `foto` (opcional): imagen junto al título. /nosotros pasa una foto de
 * equipo (C7); la Home no pasa nada y se ve igual que antes.
 */
export default function ComoTrabajamos({ foto }: { foto?: ReactNode } = {}) {
  return (
    <section
      id="proceso"
      aria-labelledby="proceso-titulo"
      className="bg-white py-12 lg:py-20"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className={foto ? "lg:flex lg:items-center lg:justify-between lg:gap-12" : undefined}>
        <div className="max-w-2xl">
          <span className="font-mono text-[10px] sm:text-[11px] tracking-[0.18em] uppercase text-[#0A0A0A]/60">
            Cómo trabajamos
          </span>
          <h2
            id="proceso-titulo"
            className="text-[1.6rem] sm:text-3xl lg:text-[2.5rem] font-bold text-[#0A0A0A] leading-[1.15] mt-3 text-balance tracking-tight"
          >
            Así es trabajar con nosotros
          </h2>
        </div>
        {foto && <div className="mt-6 lg:mt-0 lg:w-[400px] lg:shrink-0">{foto}</div>}
        </div>

        <ol className="mt-8 lg:mt-12 grid grid-cols-1 lg:grid-cols-5 lg:gap-6">
          {pasos.map((paso, i) => {
            const ultimo = i === pasos.length - 1
            return (
              <li
                key={paso.n}
                className="relative grid grid-cols-[2.5rem_1fr] gap-x-4 pb-7 last:pb-0 lg:block lg:pb-0"
              >
                {/* Conector al paso siguiente: hacia abajo en móvil, hacia la
                    derecha desde lg. Termina en una punta que marca el sentido. */}
                {!ultimo && (
                  <span
                    aria-hidden="true"
                    className="absolute left-[19px] top-11 bottom-1 w-0.5 bg-[#0A0A0A] text-[#0A0A0A] lg:left-[3.25rem] lg:-right-5 lg:top-[23px] lg:bottom-auto lg:w-auto lg:h-0.5"
                  >
                    <svg
                      viewBox="0 0 10 8"
                      className="lg:hidden absolute -bottom-px left-1/2 -translate-x-1/2 w-2.5 h-2"
                    >
                      <path d="M0 0h10L5 8z" fill="currentColor" />
                    </svg>
                    <svg
                      viewBox="0 0 8 10"
                      className="hidden lg:block absolute -right-px top-1/2 -translate-y-1/2 w-2 h-2.5"
                    >
                      <path d="M0 0l8 5-8 5z" fill="currentColor" />
                    </svg>
                  </span>
                )}

                <span
                  aria-hidden="true"
                  className="relative flex items-center justify-center w-10 h-10 lg:w-12 lg:h-12 bg-[#0A0A0A] text-[#4cfc0f]"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.75}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-5 h-5 lg:w-6 lg:h-6"
                    aria-hidden="true"
                  >
                    {paso.icon.map((d) => (
                      <path key={d} d={d} />
                    ))}
                  </svg>
                </span>

                <div className="lg:mt-4 lg:pr-2">
                  <span aria-hidden="true" className="font-mono text-[10px] tnum tracking-[0.14em] text-[#6B6B6B]">
                    {paso.n}
                  </span>
                  <h3 className="text-base lg:text-lg font-bold text-[#0A0A0A] leading-snug">
                    {paso.title}
                  </h3>
                  <p className="text-[#555] text-sm leading-relaxed mt-1">{paso.linea}</p>
                  {paso.recibes && (
                    <p className="text-[#6B6B6B] text-xs leading-relaxed mt-1.5">
                      <span className="font-semibold text-[#1F7A00]">Recibes:</span> {paso.recibes}
                    </p>
                  )}
                </div>
              </li>
            )
          })}
        </ol>

        {/* Tiempos típicos (deck §2.9, confirmados), desde siteConfig. */}
        <p className="text-[#555] text-sm mt-8 lg:mt-10 leading-relaxed">
          Tiempos típicos: de {T["sitio-funcional"].min} a {T["sitio-funcional"].max} semanas un sitio
          funcional; de {T.plataforma.min} a {T.plataforma.max} una plataforma.
        </p>

        {/* Disciplinas: apoyo, no protagonista */}
        <div className="mt-8 lg:mt-12 max-w-4xl">
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#6B6B6B]">
            Lo que entra en cada proyecto, según lo que necesite
          </p>
          <ul className="flex flex-wrap gap-1.5 mt-3">
            {disciplinas.map((d) => (
              <li
                key={d}
                className="font-mono text-[10px] text-[#555] border border-[#E3E3DF] px-2 py-1.5"
              >
                {d}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
