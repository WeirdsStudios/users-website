"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import { calcularCosto } from "@/lib/motor/costo"
import { trackEvent } from "@/lib/analytics/track"
import { siteConfig } from "@/lib/site-config"
import { CTA } from "@/lib/cta"

/**
 * «¿Cuánto te cuesta seguir trabajando igual?»
 *
 * Separada del Diagnóstico (D10). Aquí no hay números nuestros: todo lo que
 * se multiplica lo escribe la persona, y el resultado se llama hipotético
 * porque lo es. No se compara con ningún precio de USERS ni se calcula
 * «retorno»: sería inventar una promesa.
 *
 * Nada sale del navegador.
 */

const mxn = (n: number) =>
  new Intl.NumberFormat("es-MX", { style: "currency", currency: "MXN", maximumFractionDigits: 0 }).format(n)

type Campo = "horasSemana" | "valorHora" | "perdidosMes" | "ticket" | "porcentajeCompra"

const CAMPOS: { id: Campo; label: string; ayuda: string; placeholder: string; sufijo?: string }[] = [
  {
    id: "horasSemana",
    label: "¿Cuántas horas a la semana se van en tareas a mano?",
    ayuda: "Cotizar, agendar, contestar lo mismo, pasar datos de un lado a otro.",
    placeholder: "Ej. 8",
    sufijo: "horas",
  },
  {
    id: "valorHora",
    label: "¿Cuánto vale una hora de ese trabajo?",
    ayuda: "Lo que te cuesta una hora de la persona que lo hace, o lo que cobrarías tú.",
    placeholder: "Ej. 150",
    sufijo: "MXN",
  },
  {
    id: "perdidosMes",
    label: "¿A cuántas personas al mes no alcanzas a atender a tiempo?",
    ayuda: "Preguntaron y no les contestaste a tiempo, o se fueron sin avisar.",
    placeholder: "Ej. 10",
    sufijo: "personas",
  },
  {
    id: "ticket",
    label: "¿Cuánto te deja en promedio una venta?",
    ayuda: "Lo que queda después de tus costos, no lo que cobras.",
    placeholder: "Ej. 800",
    sufijo: "MXN",
  },
  {
    id: "porcentajeCompra",
    label: "De esas personas, ¿qué porcentaje crees que sí habría comprado?",
    ayuda: "Tu mejor estimado. Si dudas, pon un número bajo.",
    placeholder: "Ej. 20",
    sufijo: "%",
  },
]

export default function CalculadoraClient() {
  const [v, setV] = useState<Record<Campo, string>>({
    horasSemana: "",
    valorHora: "",
    perdidosMes: "",
    ticket: "",
    porcentajeCompra: "",
  })
  const [usada, setUsada] = useState(false)

  const r = useMemo(() => {
    const n = (s: string) => (s.trim() === "" ? null : Number(s.replace(/,/g, "")))
    return calcularCosto({
      horasSemana: n(v.horasSemana),
      valorHora: n(v.valorHora),
      perdidosMes: n(v.perdidosMes),
      ticket: n(v.ticket),
      porcentajeCompra: n(v.porcentajeCompra),
    })
  }, [v])

  const cambiar = (id: Campo, valor: string) => {
    setV((p) => ({ ...p, [id]: valor }))
    if (!usada) {
      setUsada(true)
      trackEvent("calculator_used", { cta: "calculadora" })
    }
  }

  return (
    <div className="max-w-2xl mx-auto px-5 sm:px-6 pt-5 pb-14">
      <Link href="/" className="inline-block font-mono text-[11px] text-[#8A8A8A] hover:text-white transition-colors py-1.5">
        ← {siteConfig.wordmark}
      </Link>

      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#4cfc0f] mt-6">Calculadora</p>
      <h1 className="text-[1.7rem] lg:text-4xl font-bold text-white mt-2 tracking-tight text-balance leading-[1.1]">
        ¿Cuánto te cuesta seguir trabajando igual?
      </h1>
      <p className="text-[#B0B0B0] text-[15px] mt-4 leading-relaxed max-w-prose">
        Pon tus propios números. No usamos cifras nuestras ni te pedimos datos: todo se calcula en tu
        pantalla.
      </p>

      <form className="mt-8 space-y-6" onSubmit={(e) => e.preventDefault()} noValidate>
        {CAMPOS.map((c) => (
          <label key={c.id} className="block">
            <span className="text-base font-semibold text-white">{c.label}</span>
            <span className="block text-[#8A8A8A] text-[13px] mt-1 leading-relaxed">{c.ayuda}</span>
            <span className="flex items-center gap-2 mt-2.5">
              <input
                inputMode="decimal"
                value={v[c.id]}
                onChange={(e) => cambiar(c.id, e.target.value.replace(/[^\d.,]/g, ""))}
                placeholder={c.placeholder}
                className="w-full bg-[#0E0E0E] border border-[#2A2A2A] px-4 py-3.5 text-[15px] text-white placeholder:text-[#6E6E6E] focus:outline-none focus:border-[#4cfc0f]"
              />
              {c.sufijo && <span className="font-mono text-[11px] text-[#8A8A8A] shrink-0 w-14">{c.sufijo}</span>}
            </span>
          </label>
        ))}
      </form>

      <section
        aria-live="polite"
        className="border border-[#242424] bg-[#0E0E0E] p-5 lg:p-6 mt-9"
      >
        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#8A8A8A]">
          Resultado hipotético
        </p>
        {r.vacio ? (
          <p className="text-[#B0B0B0] text-sm mt-3 leading-relaxed">
            Escribe tus números arriba y aquí aparece lo que suman.
          </p>
        ) : (
          <>
            <p className="text-3xl lg:text-4xl font-bold text-white tnum mt-3">
              {mxn(r.totalMes)} <span className="text-base font-normal text-[#8A8A8A]">al mes</span>
            </p>
            <p className="text-[#8A8A8A] text-sm mt-1 tnum">{mxn(r.totalAnio)} al año, si todo se mantuviera igual.</p>
            <ul className="mt-5 pt-5 border-t border-[#1F1F1F] space-y-2.5 text-sm">
              <li className="flex justify-between gap-4">
                <span className="text-[#B0B0B0]">Tiempo en tareas a mano</span>
                <span className="text-white tnum">{mxn(r.tiempoMes)}</span>
              </li>
              <li className="flex justify-between gap-4">
                <span className="text-[#B0B0B0]">Ventas que se escapan</span>
                <span className="text-white tnum">{mxn(r.ventasMes)}</span>
              </li>
            </ul>
          </>
        )}
        <p className="text-[#8A8A8A] text-[13px] mt-5 leading-relaxed">
          Esto no es una promesa de ahorro ni de ventas: es lo que resulta de multiplicar los números que
          tú escribiste. Si un dato es una suposición, el resultado también lo es. Un sitio o un sistema
          no recupera todo eso; sirve para saber cuánto pesa lo que hoy se hace a mano.
        </p>
      </section>

      <div className="mt-8">
        <p className="text-white font-semibold">¿Y qué haría falta para cambiarlo?</p>
        <p className="text-[#8A8A8A] text-sm mt-1.5 leading-relaxed">
          El diagnóstico te dice qué resolver hoy y qué puede esperar. Es gratis y no pide tus datos.
        </p>
        <Link
          href="/analisis"
          className="inline-flex bg-[#4cfc0f] text-black font-bold px-6 py-3.5 text-sm mt-4 transition-opacity hover:opacity-90"
        >
          {CTA.analizarGratis} →
        </Link>
      </div>
    </div>
  )
}
