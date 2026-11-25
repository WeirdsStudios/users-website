import { Palette, Megaphone, Workflow, Layers, Server, type LucideIcon } from "lucide-react"
import { EQUIPO_EXPERIENCIA, EXPERTOS } from "@/lib/expertos"

/** Icono por especialidad, en el orden de EXPERTOS (C4). Decorativos. */
const ICONOS_EXPERTOS: LucideIcon[] = [Palette, Megaphone, Workflow, Layers, Server]

/**
 * «Los expertos que nos acompañan» (COPY_DECK_V2 §14): cinco tarjetas sin
 * nombres, con icono y una línea. La usan la home (Equipo) y /consultoria.
 *
 * `conExperiencia`: la cifra de experiencia combinada va una sola vez arriba
 * de la fila (§14). En /consultoria el párrafo «Quién te atiende» ya la dice,
 * así que ahí se omite para no repetirla.
 */
export default function ExpertosFila({
  conExperiencia = true,
  className = "",
}: {
  conExperiencia?: boolean
  className?: string
}) {
  return (
    <div className={className}>
      <h3 className="font-mono text-[10px] sm:text-[11px] tracking-[0.18em] uppercase text-[#8A8A8A]">
        Los expertos que nos acompañan
      </h3>
      {conExperiencia && (
        <p className="text-white text-[15px] lg:text-base font-semibold mt-3 max-w-3xl leading-relaxed">
          {EQUIPO_EXPERIENCIA}
        </p>
      )}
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
  )
}
