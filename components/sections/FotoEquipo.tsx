import Image from "next/image"
import { FOTOS_EQUIPO, type FotoEquipoId } from "@/lib/encuadre"

/**
 * Foto de equipo para los bloques «quién te atiende» fuera de la Home (C7).
 * Se muestra en su proporción original (nada recortado); el punto focal de
 * lib/encuadre se aplica por si el contenedor la recorta. Los retratos de
 * IA llevan su pie; las fotos de stock, ninguno.
 *
 * `sizes` lo pasa cada página: depende de su columna. Lazy salvo que esté en
 * el primer pantallazo (`prioridad`).
 */
export default function FotoEquipo({
  id,
  sizes,
  className = "",
  prioridad = false,
}: {
  id: FotoEquipoId
  sizes: string
  className?: string
  prioridad?: boolean
}) {
  const f = FOTOS_EQUIPO[id]
  return (
    <figure className={className}>
      <Image
        src={f.src}
        alt={f.alt}
        width={f.width}
        height={f.height}
        sizes={sizes}
        {...(prioridad ? { loading: "eager" as const, fetchPriority: "high" as const } : { loading: "lazy" as const })}
        className="block w-full h-auto object-cover border border-[#1F1F1F]"
        style={{ objectPosition: f.foco }}
      />
      {f.ia && (
        <figcaption className="font-mono text-[11px] tracking-[0.04em] text-[#B0B0B0] mt-2">
          Imágenes generadas con IA
        </figcaption>
      )}
    </figure>
  )
}
