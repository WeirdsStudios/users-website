import Image from "next/image"
import {
  Check,
  Minus,
  X,
  MonitorSmartphone,
  MousePointerClick,
  LayoutDashboard,
  Zap,
  Receipt,
  ShieldCheck,
  MessageCircle,
  LifeBuoy,
  type LucideIcon,
} from "lucide-react"
import { siteConfig } from "@/lib/site-config"

/**
 * «Por qué USERS» (PLAN_OPTIMIZACION_V1, fase 2), en formato de infografía
 * (regla de Haza, 2026-11-29: menos texto, más foto, iconos y gráficas).
 *
 *   · Foto editorial + la tesis en una frase.
 *   · Los tres pilares como diagrama de tres pasos con icono.
 *   · Una matriz comparativa con marcas (sí / depende / no) en lugar de
 *     párrafos. Compara casos de uso, no calidades: plantilla, freelancer y
 *     agencia sí convienen en ciertos casos, por eso hay «depende».
 *
 * circulo-02 salió de la home con el teaser de consultoría; aquí no se repite.
 */
const { payment } = siteConfig.terms

const PILARES: { icono: LucideIcon; titulo: string; texto: string }[] = [
  { icono: MonitorSmartphone, titulo: "Lo que ve tu cliente", texto: "Tu sitio y tu marca" },
  { icono: MousePointerClick, titulo: "Lo que hace ahí mismo", texto: "Cotiza, compra o reserva" },
  { icono: LayoutDashboard, titulo: "Lo que tú administras", texto: "Tu panel, sin depender de nadie" },
]

type Marca = "si" | "depende" | "no"
const OPCIONES = ["Plantilla", "Freelancer", "Agencia", "USERS"] as const

const FILAS: { icono: LucideIcon; criterio: string; marcas: [Marca, Marca, Marca, Marca] }[] = [
  { icono: Zap, criterio: "Hace algo por tu negocio: cotiza, vende o agenda", marcas: ["depende", "depende", "si", "si"] },
  { icono: Receipt, criterio: "Precio claro, con IVA, desde el inicio", marcas: ["si", "depende", "depende", "si"] },
  { icono: ShieldCheck, criterio: `El ${payment.onDelivery}% final, hasta que apruebas`, marcas: ["no", "depende", "depende", "si"] },
  { icono: MessageCircle, criterio: "Hablas con quien lo construye", marcas: ["no", "si", "no", "si"] },
  { icono: LifeBuoy, criterio: "Alguien responde después de publicar", marcas: ["depende", "depende", "si", "si"] },
]

const ICONO_MARCA: Record<Marca, { icono: LucideIcon; clase: string; texto: string }> = {
  si: { icono: Check, clase: "text-[#4cfc0f]", texto: "Sí" },
  depende: { icono: Minus, clase: "text-[#B0B0B0]", texto: "Depende" },
  no: { icono: X, clase: "text-[#5A5A5A]", texto: "No" },
}

function MarcaCelda({ marca, destacada }: { marca: Marca; destacada?: boolean }) {
  const m = ICONO_MARCA[marca]
  return (
    <span
      className={`flex items-center justify-center py-3 ${destacada ? "bg-[#4cfc0f]/[0.07]" : ""}`}
    >
      <m.icono className={`size-5 ${m.clase}`} strokeWidth={2.25} aria-hidden="true" />
      <span className="sr-only">{m.texto}</span>
    </span>
  )
}

export default function PorQueUsers() {
  return (
    <section
      id="por-que-users"
      aria-labelledby="por-que-users-titulo"
      className="bg-[#0A0A0A] text-white py-12 lg:py-20 border-t border-[#1A1A1A]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-12 lg:items-center">
          <div className="lg:col-span-6">
            <span className="font-mono text-[10px] sm:text-[11px] tracking-[0.18em] uppercase text-[#4cfc0f]">
              Por qué USERS
            </span>
            <h2
              id="por-que-users-titulo"
              className="text-[1.6rem] sm:text-3xl lg:text-[2.5rem] font-bold leading-[1.15] mt-3 text-balance tracking-tight"
            >
              Una página que solo informa deja el trabajo donde estaba.
            </h2>

            {/* Los tres pilares como diagrama de pasos. */}
            <ol className="grid grid-cols-3 gap-2 sm:gap-3 mt-7">
              {PILARES.map((p, i) => (
                <li key={p.titulo} className="relative border border-[#242424] bg-[#0E0E0E] p-3 sm:p-4">
                  <span className="font-mono text-[10px] text-[#4cfc0f] tnum">0{i + 1}</span>
                  <span
                    aria-hidden="true"
                    className="mt-2 flex items-center justify-center size-9 sm:size-10 rounded-full border border-[#4cfc0f]/40 text-[#4cfc0f]"
                  >
                    <p.icono className="size-[18px]" strokeWidth={1.75} />
                  </span>
                  <p className="text-[13px] sm:text-sm font-bold mt-3 leading-snug">{p.titulo}</p>
                  <p className="text-[11px] sm:text-xs text-[#8A8A8A] mt-1 leading-snug">{p.texto}</p>
                </li>
              ))}
            </ol>
          </div>

          <figure className="lg:col-span-6 relative aspect-[3/2] rounded-2xl overflow-hidden ring-1 ring-white/10 bg-[#111]">
            <Image
              src="/imgs/circulos/circulo-02.webp"
              alt="La dueña de un estudio de belleza atiende a una clienta contenta"
              fill
              loading="lazy"
              sizes="(min-width: 1024px) 560px, 100vw"
              className="object-cover"
            />
            <figcaption className="absolute left-3 bottom-3 sm:left-4 sm:bottom-4 bg-black/75 backdrop-blur px-3 py-2 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.12em] text-white">
              Tu sitio trabaja mientras tú atiendes
            </figcaption>
          </figure>
        </div>

        {/* Matriz comparativa. */}
        <div className="mt-10 lg:mt-14 border border-[#1F1F1F]" role="table" aria-label="Comparativo: plantilla, freelancer, agencia y USERS">
          <div role="row" className="grid grid-cols-4 lg:grid-cols-[minmax(0,2fr)_repeat(4,minmax(0,1fr))] border-b border-[#1F1F1F] bg-[#0E0E0E]">
            <span role="columnheader" className="hidden lg:block px-5 py-3 font-mono text-[10px] uppercase tracking-[0.14em] text-[#8A8A8A]">
              Qué obtienes
            </span>
            {OPCIONES.map((o) => (
              <span
                key={o}
                role="columnheader"
                className={`py-3 text-center text-[12px] sm:text-sm font-bold ${o === "USERS" ? "text-[#4cfc0f] bg-[#4cfc0f]/[0.07]" : "text-white"}`}
              >
                {o}
              </span>
            ))}
          </div>
          {FILAS.map((f) => (
            <div
              key={f.criterio}
              role="row"
              className="grid grid-cols-4 lg:grid-cols-[minmax(0,2fr)_repeat(4,minmax(0,1fr))] border-b last:border-b-0 border-[#1F1F1F]"
            >
              <span
                role="rowheader"
                className="col-span-4 lg:col-span-1 flex items-center gap-2.5 px-4 lg:px-5 pt-3 lg:py-3 text-[13px] sm:text-sm text-[#D4D4D4]"
              >
                <f.icono className="size-4 shrink-0 text-[#8A8A8A]" strokeWidth={1.75} aria-hidden="true" />
                {f.criterio}
              </span>
              {f.marcas.map((m, i) => (
                <span role="cell" key={OPCIONES[i]}>
                  <MarcaCelda marca={m} destacada={OPCIONES[i] === "USERS"} />
                </span>
              ))}
            </div>
          ))}
        </div>
        <p className="flex flex-wrap gap-x-5 gap-y-1 mt-3 font-mono text-[10px] uppercase tracking-[0.12em] text-[#8A8A8A]">
          <span className="inline-flex items-center gap-1.5"><Check className="size-3.5 text-[#4cfc0f]" aria-hidden="true" /> Sí</span>
          <span className="inline-flex items-center gap-1.5"><Minus className="size-3.5 text-[#B0B0B0]" aria-hidden="true" /> Depende</span>
          <span className="inline-flex items-center gap-1.5"><X className="size-3.5 text-[#5A5A5A]" aria-hidden="true" /> No</span>
        </p>
      </div>
    </section>
  )
}
