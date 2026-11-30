import { Check, Clock } from "lucide-react"

/**
 * Cómo se ve el resultado, antes de empezar.
 *
 * Es un EJEMPLO y lo dice: ningún texto de aquí sale de un diagnóstico real ni
 * promete un resultado. Sirve para que la persona sepa qué se lleva a cambio
 * de contestar —dos columnas, una recomendación honesta— y decida si vale la
 * pena. Contenido genérico a propósito: no menciona precios ni plazos.
 */
export default function ResultPreview() {
  return (
    <figure
      className="relative border border-[#242424] bg-[#0E0E0E] p-4 sm:p-5"
      aria-label="Ejemplo de cómo se ve un diagnóstico"
    >
      <figcaption className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#8A8A8A]">
        Así se ve tu resultado · ejemplo, no es el tuyo
      </figcaption>

      <p className="text-base sm:text-lg font-bold text-white leading-snug mt-3 text-balance">
        «Antes de vender más, conviene que tu negocio deje de sostenerse en trabajo manual.»
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">
        <div className="border border-[#4cfc0f]/35 bg-[#0A0A0A] p-3.5">
          <p className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#4cfc0f]">
            <Check className="w-3 h-3" aria-hidden="true" /> Resolver hoy
          </p>
          <p className="text-[13px] text-white font-semibold mt-2">Lo que más te está costando</p>
          <p className="text-[12px] text-[#8A8A8A] mt-1 leading-relaxed">
            Una sola cosa, la que más pesa según tus respuestas.
          </p>
        </div>
        <div className="border border-[#242424] bg-[#0A0A0A] p-3.5">
          <p className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#8A8A8A]">
            <Clock className="w-3 h-3" aria-hidden="true" /> Dejar para después
          </p>
          <p className="text-[13px] text-white font-semibold mt-2">Lo que puede esperar</p>
          <p className="text-[12px] text-[#8A8A8A] mt-1 leading-relaxed">
            Lo que no necesitas construir todavía. A veces, casi todo.
          </p>
        </div>
      </div>

      <p className="text-[12px] text-[#8A8A8A] mt-4 leading-relaxed">
        Y una recomendación honesta: si por ahora no hace falta construir nada, te lo decimos.
      </p>
    </figure>
  )
}
