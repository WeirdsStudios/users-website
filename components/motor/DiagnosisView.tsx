"use client"

import Link from "next/link"
import { STATE_LABEL, type Diagnosis, type DimensionState } from "@/lib/motor/types"
import { Check, Clock } from "lucide-react"
import { PROJECT_STATUS_FRASE, PROJECT_STATUS_LABEL } from "@/lib/projects"
import { siteConfig, tienePrecio } from "@/lib/site-config"
import { CTA } from "@/lib/cta"

/**
 * El diagnóstico, como lo ve la persona.
 *
 * BLOQUES CORTOS, no un muro: resumen, qué vemos, mapa, oportunidades,
 * recomendación y alcance, consultoría (solo si aplica), punto de partida,
 * por qué, siguiente paso. Cada uno cabe en una pantalla de móvil. La
 * numeración se calcula: si un bloque no aplica, los demás no dejan hueco.
 *
 * SIN LIBRERÍA DE GRÁFICAS. El mapa son cuatro estados con etiqueta de texto
 * y un indicador de posición: añadir una dependencia de charting para pintar
 * seis filas sería pagar 40 KB por algo que hace el CSS.
 *
 * SIN COLOR COMO ÚNICO CANAL. Cada estado se nombra con palabras además de
 * pintarse: quien no distingue el verde del ámbar lee exactamente lo mismo.
 */

const STATE_STYLE: Record<DimensionState, { dot: string; text: string; fill: number }> = {
  prioridad: { dot: "bg-[#FF6B4A]", text: "text-[#FF9E86]", fill: 1 },
  oportunidad: { dot: "bg-[#FFC83D]", text: "text-[#FFD874]", fill: 2 },
  funcional: { dot: "bg-[#8A8A8A]", text: "text-[#B0B0B0]", fill: 3 },
  solido: { dot: "bg-[#4cfc0f]", text: "text-[#4cfc0f]", fill: 4 },
}

function Block({
  n,
  title,
  children,
}: {
  n: string
  title: string
  children: React.ReactNode
}) {
  return (
    <section className="border-t border-[#1F1F1F] pt-6 mt-6 first:border-0 first:pt-0 first:mt-0">
      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#8A8A8A]">
        {n} — {title}
      </p>
      <div className="mt-3.5">{children}</div>
    </section>
  )
}

export default function DiagnosisView({
  diagnosis,
  businessName,
  onContact,
}: {
  diagnosis: Diagnosis
  businessName?: string
  onContact: () => void
}) {
  const d = diagnosis
  const rec = d.recomendacion
  const hoy = d.oportunidades.filter((o) => o.horizon === "ahora")
  const despues = d.oportunidades.filter((o) => o.horizon !== "ahora")
  let bloque = 0
  const num = () => String(++bloque).padStart(2, "0")

  /** WhatsApp para reservar un servicio de consultoría, con la referencia. */
  const reservarUrl = (nombre: string) =>
    `https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent(
      `Hola, vi la consultoría en users.mx y quiero reservar «${nombre}». Mi referencia del diagnóstico es ${d.ref}.`
    )}`

  return (
    <div className="text-white">
      {/* ── 1. Resumen ── */}
      <div>
        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#4cfc0f]">
          Diagnóstico digital USERS
          {businessName ? ` · ${businessName}` : ""}
        </p>
        <h2 className="text-[1.5rem] sm:text-2xl lg:text-[2rem] font-bold leading-[1.15] mt-3 text-balance tracking-tight">
          {d.headline}
        </h2>
        <p className="flex flex-wrap items-center gap-x-2 gap-y-1 mt-4 text-sm">
          <span className="text-[#8A8A8A]">Prioridad principal:</span>
          <span className="font-semibold text-white">{d.prioridad.label}</span>
          <span className={`font-mono text-[11px] ${STATE_STYLE[d.prioridad.state].text}`}>
            ({STATE_LABEL[d.prioridad.state]})
          </span>
        </p>
      </div>

      <div className="mt-8">
        {/* ── 2. Qué vemos ── */}
        {d.observaciones.length > 0 && (
          <Block n={num()} title="Qué vemos">
            <ul className="space-y-2.5">
              {d.observaciones.map((o) => (
                <li key={o} className="flex items-start gap-2.5">
                  <span className="text-[#4cfc0f] font-mono text-xs shrink-0 mt-1" aria-hidden="true">
                    ·
                  </span>
                  <span className="text-[#B0B0B0] text-sm leading-relaxed">{o}</span>
                </li>
              ))}
            </ul>
          </Block>
        )}

        {/* ── 3. Mapa del negocio ── */}
        <Block n={num()} title="Mapa de tu negocio">
          <ul className="space-y-2.5">
            {d.dimensions.map((dim) => {
              const st = STATE_STYLE[dim.state]
              return (
                <li key={dim.id} className="flex items-center gap-3">
                  <span className="w-28 sm:w-36 shrink-0 text-[13px] text-white">{dim.label}</span>
                  <span
                    className="flex gap-0.5 shrink-0"
                    role="img"
                    aria-label={`${dim.label}: ${STATE_LABEL[dim.state]}`}
                  >
                    {[1, 2, 3, 4].map((i) => (
                      <span
                        key={i}
                        aria-hidden="true"
                        // Relleno: conserva su color al imprimir. Vacío: solo contorno.
                        {...(i <= st.fill ? { "data-print-keep": "" } : { "data-print-empty": "" })}
                        className={`w-4 sm:w-6 h-1.5 ${i <= st.fill ? st.dot : "bg-[#242424]"}`}
                      />
                    ))}
                  </span>
                  {/* El estado también en palabras: el color no es el único canal */}
                  <span className={`font-mono text-[10px] ${st.text} truncate`} aria-hidden="true">
                    {STATE_LABEL[dim.state]}
                  </span>
                </li>
              )
            })}
          </ul>
        </Block>

        {/* ── 4. Resolver hoy / Dejar para después ──
            Las oportunidades ya vienen ordenadas por peso: la primera es la
            que más urge. Solo esa es «hoy»; el resto puede esperar. Cuando no
            hay nada que construir, las dos columnas lo dicen en vez de
            quedarse vacías o inventar trabajo. */}
        <Block n={num()} title="Qué resolver hoy y qué esperar">
          {rec.offer === null && (
            <div className="border border-[#4cfc0f]/40 bg-[#0E0E0E] p-4 lg:p-5 mb-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#4cfc0f]">
                Nuestra recomendación honesta
              </p>
              <p className="text-base lg:text-lg font-bold text-white mt-2">
                Todavía no construyas nada.
              </p>
              <p className="text-[#B0B0B0] text-sm mt-2 leading-relaxed">
                Por tus respuestas, hoy no hace falta construir nada. Más abajo te explicamos por qué.
              </p>
            </div>
          )}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="border border-[#4cfc0f]/35 bg-[#0E0E0E] p-4">
              <p className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#4cfc0f]">
                <Check className="w-3 h-3" aria-hidden="true" /> Resolver hoy
              </p>
              {hoy.length > 0 ? (
                <ul className="mt-3 space-y-3.5">
                  {hoy.map((o) => (
                    <li key={o.title}>
                      <p className="text-sm font-semibold text-white">{o.title}</p>
                      <p className="text-[#8A8A8A] text-[13px] mt-1.5 leading-relaxed">{o.body}</p>
                      {o.solution && (
                        <Link
                          href={o.solution}
                          className="inline-block font-mono text-[10px] text-white border-b border-[#4cfc0f] mt-2.5 pb-0.5 hover:text-[#4cfc0f] transition-colors print:hidden"
                        >
                          Ver cómo lo resolvemos →
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-[#B0B0B0] text-sm mt-3 leading-relaxed">
                  Nada urgente. Lo que tienes está funcionando.
                </p>
              )}
            </div>
            <div className="border border-[#242424] bg-[#0E0E0E] p-4">
              <p className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#8A8A8A]">
                <Clock className="w-3 h-3" aria-hidden="true" /> Dejar para después
              </p>
              {despues.length > 0 ? (
                <ul className="mt-3 space-y-3.5">
                  {despues.map((o) => (
                    <li key={o.title}>
                      <p className="text-sm font-semibold text-white">{o.title}</p>
                      <p className="text-[#8A8A8A] text-[13px] mt-1.5 leading-relaxed">{o.body}</p>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-[#B0B0B0] text-sm mt-3 leading-relaxed">
                  {rec.offer === null
                    ? "Todo lo demás: no hace falta construir nada todavía."
                    : "Nada más por ahora: con lo de hoy alcanza para arrancar."}
                </p>
              )}
            </div>
          </div>
        </Block>

        {/* ── 5 + 6. Recomendación y alcance ── */}
        <Block n={num()} title="Nuestra recomendación inicial">
          <div className="border border-[#4cfc0f]/30 bg-[#0E0E0E] p-4 lg:p-5">
            <h3 className="text-base lg:text-lg font-bold text-white">{d.recomendacion.title}</h3>
            <p className="text-[#B0B0B0] text-sm mt-2.5 leading-relaxed">{d.recomendacion.body}</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-5 pt-5 border-t border-[#1F1F1F]">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#4cfc0f]">
                  Primera etapa
                </p>
                <ul className="mt-2 space-y-1.5">
                  {d.recomendacion.fase_inicial.map((f) => (
                    <li key={f} className="text-[#B0B0B0] text-[13px] leading-relaxed">
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#8A8A8A]">
                  Segunda etapa
                </p>
                <ul className="mt-2 space-y-1.5">
                  {d.recomendacion.evolucion.map((f) => (
                    <li key={f} className="text-[#8A8A8A] text-[13px] leading-relaxed">
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Block>

        {/* ── Consultoría (§6) ──
            Solo aparece si alguna regla se cumple; nunca se rellena. Va antes
            del precio del proyecto porque es lo que conviene hacer antes de
            construir. Nombres y precios salen de siteConfig. */}
        {rec.consultoria && rec.consultoria.length > 0 && (
          <Block n={num()} title="Si quieres ordenar antes de construir">
            <ul className="space-y-3">
              {rec.consultoria.map((c) => (
                <li key={c.id} className="border border-[#242424] bg-[#0E0E0E] p-4">
                  <p className="text-sm font-semibold text-white">{c.nombre}</p>
                  <p className="font-mono text-[11px] text-[#4cfc0f] mt-1 tnum">{c.precio}</p>
                  <p className="text-[#8A8A8A] text-[13px] mt-2 leading-relaxed">{c.porQue}</p>
                  <a
                    href={reservarUrl(c.nombre)}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${CTA.reservar}: ${c.nombre} (WhatsApp)`}
                    className="inline-flex items-center justify-center border border-[#2E2E2E] text-white font-semibold px-4 py-2.5 text-[13px] mt-3 transition-colors hover:border-[#4cfc0f] hover:text-[#4cfc0f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4cfc0f]"
                  >
                    {CTA.reservar}
                  </a>
                </li>
              ))}
            </ul>
            {(rec.offer === "sitio-funcional" || rec.offer === "plataforma") && (
              <p className="text-[#8A8A8A] text-[13px] mt-3 leading-relaxed">
                Si después contratas el proyecto dentro de {siteConfig.consultoria.abonoDias} días,
                lo que pagues de consultoría se descuenta.
              </p>
            )}
            {siteConfig.consultoria.pagina && (
              <Link
                href={siteConfig.consultoria.pagina}
                className="inline-block font-mono text-[10px] text-white border-b border-[#4cfc0f] mt-3 pb-0.5 hover:text-[#4cfc0f] transition-colors"
              >
                Conocer la consultoría →
              </Link>
            )}
          </Block>
        )}

        {/* ── 7. Punto de partida ──
            No se titula "Inversión" a secas: lo que se muestra es el nivel
            recomendado y desde dónde parte, no una cotización. El nivel va
            primero y el precio debajo, para que se lea como "esto es lo que
            te conviene" y no como "esto es lo que cuesta". */}
        <Block n={num()} title="Punto de partida">
          {d.inversion.nivel && d.inversion.desde ? (
            <>
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#4cfc0f]">
                Nivel recomendado
              </p>
              <p className="text-lg lg:text-xl font-bold text-white mt-1.5">
                {d.inversion.nivel}
              </p>
              {d.recomendacion.offer && tienePrecio(d.recomendacion.offer) ? (
                <p className="flex flex-wrap items-baseline gap-x-1.5 mt-1">
                  <span className="font-mono text-[11px] text-[#8A8A8A]">Desde</span>
                  <span className="text-lg font-bold tnum text-white">{d.inversion.desde}</span>
                </p>
              ) : (
                // Sin precio de lista (App a medida, COPY_DECK_V2 §15).
                <p className="text-[15px] font-semibold text-white mt-1">{d.inversion.desde}.</p>
              )}
              {d.inversion.detalle && (
                <p className="text-[#B0B0B0] text-[13px] mt-1">{d.inversion.detalle}</p>
              )}
            </>
          ) : (
            <p className="text-lg font-bold text-white">{d.inversion.entrada}</p>
          )}
          <p className="text-[#8A8A8A] text-[13px] mt-3 leading-relaxed">{d.inversion.nota}</p>
          {d.recomendacion.podriaEscalar && (
            <p className="text-[#8A8A8A] text-[13px] mt-2 leading-relaxed">
              Si al revisar tu caso aparece más operación de la que alcanzan
              estas preguntas, te lo decimos antes de cotizar.
            </p>
          )}
        </Block>

        {/* ── 8. Por qué ── */}
        {d.razones.length > 0 && (
          <Block n={num()} title="Por qué esta recomendación">
            <ul className="space-y-2">
              {d.razones.map((r) => (
                <li key={r} className="text-[#B0B0B0] text-sm leading-relaxed">
                  {r}
                </li>
              ))}
            </ul>
          </Block>
        )}
      </div>

      {/* ── 9. Siguiente paso ── */}
      <div className="border border-[#4cfc0f]/40 bg-[#0E0E0E] p-5 lg:p-6 mt-8 relative corner-marks">
        <h3 className="text-lg font-bold text-white">¿Lo revisamos juntos?</h3>
        <p className="text-[#B0B0B0] text-sm mt-2 leading-relaxed">
          Este diagnóstico sale de tus respuestas. La conversación es donde se
          aterriza: qué se construye primero, con qué alcance y en cuánto tiempo.
        </p>
        {rec.caso && (
          <p className="text-[#B0B0B0] text-[13px] mt-3 leading-relaxed">
            Mira un proyecto parecido:{" "}
            <Link
              href={`/proyectos/${rec.caso.slug}`}
              className="text-white underline decoration-[#4cfc0f]/50 underline-offset-[3px] hover:decoration-[#4cfc0f]"
            >
              {rec.caso.status === "pruebas"
                ? rec.caso.name
                : `${rec.caso.name} (${PROJECT_STATUS_LABEL[rec.caso.status]})`}
            </Link>
            {/* C11b: un caso en pruebas nunca se presenta «en operación». */}
            {rec.caso.status === "pruebas" && `. ${PROJECT_STATUS_FRASE.pruebas}.`}
          </p>
        )}
        <button
          type="button"
          onClick={onContact}
          className="w-full sm:w-auto bg-[#4cfc0f] text-black font-bold px-6 py-3.5 text-sm inline-flex items-center justify-center gap-2.5 mt-5 transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          Platicar mi diagnóstico con un experto
          <span aria-hidden="true">→</span>
        </button>
        <p className="font-mono text-[10px] text-[#8A8A8A] mt-3">
          Referencia {d.ref} · sin compromiso
        </p>
        <p className="text-[#8A8A8A] text-[12px] mt-3 leading-relaxed print:hidden">
          ¿Quieres ver cuánto te cuesta seguir trabajando igual?{" "}
          <Link href="/calculadora" className="text-white underline underline-offset-4 hover:text-[#4cfc0f]">
            Usa la calculadora con tus propios números
          </Link>
          .
        </p>
      </div>
    </div>
  )
}
