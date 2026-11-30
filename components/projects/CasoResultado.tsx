import type { ResultadoCaso } from "@/lib/projects"

/**
 * «Qué cambió» de un caso: Antes / Ahora y, solo si existen, tiempo de
 * entrega, inversión y testimonio (Fase 5, D8).
 *
 * NADA SE RELLENA. Un campo sin dato no se muestra: no hay «—», ni «próximamente»,
 * ni una cifra aproximada. Si el caso no tiene nada real que decir aquí, la
 * sección entera no se pinta (`CasoResultado` devuelve null).
 */
export default function CasoResultado({ r }: { r: ResultadoCaso }) {
  const hayCambio = Boolean(r.antes || r.ahora)
  const datos = [
    r.tiempo ? { k: "Tiempo de entrega", v: r.tiempo } : null,
    r.inversion ? { k: "Inversión", v: r.inversion } : null,
  ].filter((x): x is { k: string; v: string } => x !== null)
  if (!hayCambio && datos.length === 0 && !r.testimonio) return null
  // Solo testimonio: el título no promete un antes/ahora que no se muestra.
  const titulo = hayCambio || datos.length > 0 ? "Qué cambió" : "Lo que dice el cliente"

  return (
    <section aria-labelledby="cambio" className="py-12 lg:py-20 border-t border-[#1A1A1A]">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 lg:grid lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-4">
          <h2 id="cambio" className="text-xl lg:text-2xl font-bold tracking-tight">
            {titulo}
          </h2>
        </div>
        <div className="lg:col-span-8 mt-5 lg:mt-0">
          {hayCambio && (
            <div className="grid sm:grid-cols-2 gap-3">
              {r.antes && (
                <div className="border border-[#242424] bg-[#0E0E0E] p-4 lg:p-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#8A8A8A]">Antes</p>
                  <p className="text-[#B0B0B0] text-[15px] mt-2.5 leading-relaxed">{r.antes}</p>
                </div>
              )}
              {r.ahora && (
                <div className="border border-[#4cfc0f]/35 bg-[#0E0E0E] p-4 lg:p-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#4cfc0f]">Ahora</p>
                  <p className="text-white text-[15px] mt-2.5 leading-relaxed">{r.ahora}</p>
                </div>
              )}
            </div>
          )}

          {datos.length > 0 && (
            <dl className="grid sm:grid-cols-2 gap-3 mt-3">
              {datos.map((d) => (
                <div key={d.k} className="border border-[#242424] bg-[#0E0E0E] p-4 lg:p-5">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#8A8A8A]">{d.k}</dt>
                  <dd className="text-white text-[15px] font-semibold mt-2">{d.v}</dd>
                </div>
              ))}
            </dl>
          )}

          {r.testimonio && (
            <figure className="mt-6 border-l-2 border-[#4cfc0f] pl-4">
              <blockquote className="text-white text-base lg:text-lg leading-relaxed">
                «{r.testimonio.texto}»
              </blockquote>
              <figcaption className="text-[#8A8A8A] text-sm mt-2">
                {r.testimonio.autor}
                {r.testimonio.cargo ? ` · ${r.testimonio.cargo}` : ""}
              </figcaption>
            </figure>
          )}
        </div>
      </div>
    </section>
  )
}
