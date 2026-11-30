"use client"

import { useState, useEffect, useMemo, useRef, useId } from "react"
import Link from "next/link"
import { diagnose } from "@/lib/motor/diagnose"
import {
  STEPS,
  answeredSummary,
  isStepComplete,
  pruneHidden,
  questionsForStep,
  type Answers,
  type Question,
} from "@/lib/motor/questions"
import DiagnosisView from "@/components/motor/DiagnosisView"
import ResultPreview from "@/components/motor/ResultPreview"
import { resolverOrigen, type Origen } from "@/lib/motor/origen"
import { mensajeWhatsApp, resumenCompartible } from "@/lib/motor/share"
import { Download, Share2, Check } from "lucide-react"
import { trackEvent } from "@/lib/analytics/track"
import { siteConfig } from "@/lib/site-config"
import { normalizeOfferId } from "@/lib/offer-id"
import type { Diagnosis } from "@/lib/motor/types"
import { CTA } from "@/lib/cta"

/** Ids de la consultoría sugerida para analítica: "a,b" o "ninguna". */
const consultoriaMeta = (d: Diagnosis | null) =>
  d?.recomendacion.consultoria?.map((c) => c.id).join(",") || "ninguna"

/**
 * Motor de Análisis.
 *
 * ORDEN DELIBERADO: cinco pasos de preguntas → **diagnóstico completo, gratis
 * y sin pedir nada** → contacto. La versión anterior exigía nombre, correo y
 * WhatsApp en el paso 6 para poder ver el resultado. Cobrar los datos antes de
 * demostrar utilidad es la razón más común por la que alguien abandona a dos
 * pantallas del final; aquí el diagnóstico es la demostración, y el contacto
 * se pide cuando la persona ya sabe si le sirve.
 *
 * El diagnóstico se calcula en el navegador: no depende de la red y no manda
 * nada a ningún lado hasta que la persona decide contactarnos.
 */

// v4: los pasos cambiaron de orden (Fase 4). Un borrador v3 caería en el paso equivocado.
const DRAFT_KEY = "users-motor-v4"

function Progress({ step, resumen, onBack }: { step: number; resumen: string[]; onBack?: () => void }) {
  const pct = (step / STEPS.length) * 100
  const info = STEPS[step - 1]
  return (
    <div className="sticky top-0 z-20 bg-[#0A0A0A]/95 backdrop-blur border-b border-[#1A1A1A]" data-no-print>
      <div className="max-w-2xl mx-auto px-5 sm:px-6 pt-3 pb-2 flex items-center justify-between gap-4">
        {onBack ? (
          <button
            type="button"
            onClick={onBack}
            className="font-mono text-[11px] text-[#8A8A8A] hover:text-white transition-colors py-1.5"
          >
            ← Inicio
          </button>
        ) : (
          <Link href="/" className="font-mono text-[11px] text-[#8A8A8A] hover:text-white transition-colors py-1.5">
            ← {siteConfig.wordmark}
          </Link>
        )}
        <p className="font-mono text-[11px] text-[#8A8A8A]">
          Paso {step} de {STEPS.length}
        </p>
      </div>
      {/* Lo ya contestado en este paso: la persona ve que sus respuestas se quedaron. */}
      <p
        className="max-w-2xl mx-auto px-5 sm:px-6 pb-2.5 text-[12px] leading-snug truncate"
        aria-live="polite"
      >
        <span className="text-white font-semibold">{info.title}</span>
        {resumen.length > 0 && <span className="text-[#4cfc0f]"> · {resumen.join(" · ")}</span>}
      </p>
      <div
        className="h-0.5 bg-[#1A1A1A]"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={STEPS.length}
        aria-valuenow={step}
        aria-label={`Paso ${step} de ${STEPS.length}`}
      >
        <div className="h-0.5 bg-[#4cfc0f] transition-all duration-300" style={{ width: `${pct}%` }} />
      </div>
    </div>
  )
}

function Field({
  q,
  value,
  onChange,
  nota,
}: {
  q: Question
  value: string | string[] | undefined
  onChange: (v: string | string[]) => void
  /** Aviso bajo la pregunta, p. ej. «Marcamos esto porque vienes de…». */
  nota?: string
}) {
  const groupId = useId()
  const selected = Array.isArray(value) ? value : value ? [value] : []

  const toggle = (v: string) => {
    if (q.kind === "multi") {
      const next = selected.includes(v) ? selected.filter((x) => x !== v) : [...selected, v]
      onChange(next)
    } else {
      onChange(v)
    }
  }

  return (
    <fieldset className="mb-9 border-0 p-0">
      <legend className="text-base font-semibold text-white mb-1">
        {q.label}
        {!q.required && <span className="text-[#8A8A8A] font-normal text-sm"> (opcional)</span>}
      </legend>
      {q.why && (
        <p className="text-[#8A8A8A] text-[13px] leading-relaxed mb-3.5 max-w-prose">{q.why}</p>
      )}
      {!q.why && !nota && <div className="mb-3.5" />}
      {nota && (
        <p className="text-[#4cfc0f] text-[12px] leading-relaxed mb-3.5 mt-1">{nota}</p>
      )}

      {q.kind === "text" ? (
        <input
          type="text"
          value={typeof value === "string" ? value : ""}
          onChange={(e) => onChange(e.target.value)}
          placeholder={q.placeholder}
          aria-required={q.required}
          className="w-full bg-[#0E0E0E] border border-[#2A2A2A] px-4 py-3.5 text-[15px] text-white placeholder:text-[#6E6E6E] focus:outline-none focus:border-[#4cfc0f]"
        />
      ) : (
        <div
          role={q.kind === "multi" ? "group" : "radiogroup"}
          aria-labelledby={groupId}
          className="grid grid-cols-1 sm:grid-cols-2 gap-2"
        >
          <span id={groupId} className="sr-only">
            {q.label}
          </span>
          {q.options?.map((o) => {
            const on = selected.includes(o.value)
            return (
              <button
                key={o.value}
                type="button"
                role={q.kind === "multi" ? "checkbox" : "radio"}
                aria-checked={on}
                onClick={() => toggle(o.value)}
                className={`text-left px-4 py-3.5 text-sm border transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4cfc0f] ${
                  on
                    ? "bg-[#4cfc0f] border-[#4cfc0f] text-black font-semibold"
                    : "bg-[#0E0E0E] border-[#2A2A2A] text-[#B0B0B0] hover:border-[#4A4A4A] hover:text-white"
                }`}
              >
                {/* El estado seleccionado no depende solo del color de fondo */}
                <span className="flex items-start gap-2.5">
                  <span aria-hidden="true" className="font-mono text-xs shrink-0 mt-0.5">
                    {on ? "✓" : q.kind === "multi" ? "+" : "·"}
                  </span>
                  <span>
                    {o.label}
                    {o.hint && (
                      <span className={`block text-xs mt-0.5 ${on ? "text-black/70" : "text-[#6E6E6E]"}`}>
                        {o.hint}
                      </span>
                    )}
                  </span>
                </span>
              </button>
            )
          })}
        </div>
      )}
    </fieldset>
  )
}

export default function MotorClient() {
  const [intro, setIntro] = useState(true)
  const [step, setStep] = useState(1)
  const [answers, setAnswers] = useState<Answers>({})
  const [diagnosis, setDiagnosis] = useState<Diagnosis | null>(null)
  const [origen, setOrigen] = useState<{ slug: string; origen: Origen } | null>(null)
  /** Respuestas que dejamos marcadas por venir de una solución o un caso. */
  const [prefilled, setPrefilled] = useState<string[]>([])
  const [showContact, setShowContact] = useState(false)
  const [contact, setContact] = useState({ name: "", email: "", whatsapp: "" })
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)
  const [error, setError] = useState("")
  const [copiado, setCopiado] = useState(false)
  const [fecha, setFecha] = useState("")

  const topRef = useRef<HTMLDivElement>(null)
  const started = useRef(false)
  /** Dónde está la persona, para saber en qué paso se fue si cierra la pestaña. */
  const posicion = useRef({ step: 1, enCurso: false })
  const abandonoEnviado = useRef(false)

  // Borrador y origen. El borrador manda: si la persona ya había contestado,
  // se retoma donde iba y no se le vuelve a marcar nada. Solo cuando empieza
  // de cero y llega con `?desde=` se dejan marcadas las respuestas probables.
  useEffect(() => {
    let saved: { step: number; answers: Answers } | null = null
    try {
      const raw = sessionStorage.getItem(DRAFT_KEY)
      if (raw) saved = JSON.parse(raw) as { step: number; answers: Answers }
    } catch {
      /* borrador corrupto o sin almacenamiento */
    }
    const o = resolverOrigen(new URLSearchParams(window.location.search).get("desde"))
    /* eslint-disable react-hooks/set-state-in-effect -- sessionStorage y la URL no existen en el render del servidor */
    if (o) setOrigen(o)
    if (saved?.answers && Object.keys(saved.answers).length > 0) {
      setAnswers(saved.answers)
      if (saved.step && saved.step <= STEPS.length) setStep(saved.step)
      setIntro(false)
    } else if (o && Object.keys(o.origen.prefill).length > 0) {
      setAnswers(o.origen.prefill)
      setPrefilled(Object.keys(o.origen.prefill))
    }
    /* eslint-enable react-hooks/set-state-in-effect */
  }, [])

  useEffect(() => {
    try {
      sessionStorage.setItem(DRAFT_KEY, JSON.stringify({ step, answers }))
    } catch {
      /* sin almacenamiento: el borrador solo vive en memoria */
    }
  }, [step, answers])

  // Abandono por paso (Fase 8). Solo cuenta quien ya contestó algo y se va sin
  // ver el diagnóstico. Se manda el número de paso; nunca las respuestas.
  useEffect(() => {
    posicion.current = { step, enCurso: !intro && !diagnosis && Object.keys(answers).length > 0 }
  }, [step, intro, diagnosis, answers])

  useEffect(() => {
    const alIrse = () => {
      if (abandonoEnviado.current || !posicion.current.enCurso) return
      abandonoEnviado.current = true
      trackEvent("analysis_step_abandoned", { step: posicion.current.step })
    }
    // `pagehide` y no `visibilitychange`: cambiar de pestaña no es abandonar.
    window.addEventListener("pagehide", alIrse)
    return () => window.removeEventListener("pagehide", alIrse)
  }, [])

  const complete = useMemo(() => isStepComplete(step, answers), [step, answers])
  const resumen = useMemo(() => answeredSummary(step, answers), [step, answers])

  /** Para analítica: el slug de lo que se leyó, en la clave que ya existe para eso. */
  const origenMeta = () =>
    origen ? (origen.origen.tipo === "project" ? { project: origen.slug } : { solution: origen.slug }) : {}

  const empezar = () => {
    setIntro(false)
    window.scrollTo({ top: 0 })
  }

  const update = (id: string, v: string | string[]) => {
    if (!started.current) {
      started.current = true
      trackEvent("analysis_started", { step: 1, ...origenMeta() })
    }
    setPrefilled((p) => p.filter((x) => x !== id))
    setAnswers((prev) => ({ ...prev, [id]: v }))
  }

  const goTo = (n: number) => {
    setStep(n)
    topRef.current?.scrollIntoView({ block: "start" })
  }

  const next = () => {
    trackEvent("analysis_progressed", { step })
    if (step < STEPS.length) return goTo(step + 1)

    const d = diagnose(answers)
    setDiagnosis(d)
    setFecha(new Date().toLocaleDateString("es-MX", { day: "numeric", month: "long", year: "numeric" }))
    trackEvent("analysis_completed", {
      step: STEPS.length,
      category: d.recomendacion.category,
      // Nivel comercial recomendado. Se manda aparte de `category`: una mide
      // qué se diagnosticó, la otra qué se propuso vender.
      offer: normalizeOfferId(d.recomendacion.offer) ?? "ninguna",
      consultoria: consultoriaMeta(d),
      ...origenMeta(),
    })
    topRef.current?.scrollIntoView({ block: "start" })
  }

  const whatsappUrl = () => {
    if (!diagnosis) return "#"
    const texto = mensajeWhatsApp(diagnosis, answers, origen?.origen.etiqueta)
    return `https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent(texto)}`
  }

  /** «Guardar como PDF»: el diálogo de impresión del navegador lo ofrece en todos. */
  const guardarPdf = () => {
    trackEvent("analysis_exported", { cta: "pdf" })
    window.print()
  }

  /** Compartir con la referencia. Sin nombre del negocio ni ingresos. */
  const compartir = async () => {
    if (!diagnosis) return
    trackEvent("analysis_exported", { cta: "share" })
    const text = resumenCompartible(diagnosis, answers, origen?.origen.etiqueta)
    try {
      if (typeof navigator.share === "function") {
        await navigator.share({ title: "Diagnóstico USERS", text })
        return
      }
    } catch (e) {
      // Cerrar el panel de compartir no es un error: no se copia nada a escondidas.
      if (e instanceof DOMException && e.name === "AbortError") return
    }
    try {
      await navigator.clipboard.writeText(text)
      setCopiado(true)
      setTimeout(() => setCopiado(false), 2500)
    } catch {
      /* sin portapapeles: el botón de PDF y el de WhatsApp siguen ahí */
    }
  }

  const submitContact = async (e: React.FormEvent) => {
    e.preventDefault()
    setSending(true)
    setError("")
    try {
      const res = await fetch("/api/analisis/calcular", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          // Las respuestas a preguntas ocultas no se envían.
          answers: pruneHidden(answers),
          diagnosis: diagnosis
            ? {
                ref: diagnosis.ref,
                prioridad: diagnosis.prioridad.id,
                categoria: diagnosis.recomendacion.category,
                // Campos dentro del MISMO JSONB `diagnostico`: no hace falta
                // migración, y los leads viejos simplemente no los traen.
                oferta: diagnosis.recomendacion.offer ?? null,
                consultoria: diagnosis.recomendacion.consultoria?.map((c) => c.id) ?? [],
                caso: diagnosis.recomendacion.caso?.slug ?? null,
                titular: diagnosis.headline,
                desde: origen?.slug ?? null,
              }
            : null,
          contact,
        }),
      })
      if (!res.ok) throw new Error()
      setSent(true)
      trackEvent("analysis_contact_clicked", {
        category: diagnosis?.recomendacion.category,
        offer: normalizeOfferId(diagnosis?.recomendacion.offer) ?? "ninguna",
        consultoria: consultoriaMeta(diagnosis),
        ...origenMeta(),
      })
      try {
        sessionStorage.removeItem(DRAFT_KEY)
      } catch {
        /* nada que limpiar */
      }
    } catch {
      setError(
        "No pudimos enviar tus datos. Puedes intentar de nuevo o escribirnos por WhatsApp con tu referencia."
      )
    } finally {
      setSending(false)
    }
  }

  // ── Resultado ──────────────────────────────────────────────────────────────
  if (diagnosis) {
    return (
      <div ref={topRef} className="max-w-2xl mx-auto px-5 sm:px-6 py-10 lg:py-16">
        {/* Solo en papel: de dónde viene el PDF y cómo retomarlo. */}
        <p className="hidden print:block text-[12px] mb-6">
          users.mx · Diagnóstico generado el {fecha} · Referencia {diagnosis.ref}
        </p>

        <div className="motor-print">
          <DiagnosisView
            diagnosis={diagnosis}
            businessName={typeof answers.businessName === "string" ? answers.businessName : undefined}
            onContact={() => {
              trackEvent("analysis_result_cta_clicked", { cta: "contact" })
              setShowContact(true)
              requestAnimationFrame(() =>
                document.getElementById("contacto-motor")?.scrollIntoView({ behavior: "smooth" })
              )
            }}
          />
        </div>

        {/* Guardarlo y compartirlo: para quien quiere pensarlo o enseñárselo a su socio. */}
        <div className="border border-[#242424] bg-[#0E0E0E] p-4 lg:p-5 mt-6 print:hidden" data-no-print>
          <p className="text-sm font-semibold text-white">Llévatelo contigo</p>
          <p className="text-[#8A8A8A] text-[13px] mt-1.5 leading-relaxed">
            Guárdalo en PDF o compártelo con tu referencia{" "}
            <span className="text-[#4cfc0f] font-mono">{diagnosis.ref}</span>. El resumen no lleva el
            nombre de tu negocio ni tus ingresos.
          </p>
          <div className="flex flex-col sm:flex-row gap-2.5 mt-3.5">
            <button
              type="button"
              onClick={guardarPdf}
              className="inline-flex items-center justify-center gap-2 border border-[#2E2E2E] text-white font-semibold px-4 py-2.5 text-[13px] transition-colors hover:border-[#4cfc0f] hover:text-[#4cfc0f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4cfc0f]"
            >
              <Download className="w-4 h-4" aria-hidden="true" /> Guardar como PDF
            </button>
            <button
              type="button"
              onClick={compartir}
              className="inline-flex items-center justify-center gap-2 border border-[#2E2E2E] text-white font-semibold px-4 py-2.5 text-[13px] transition-colors hover:border-[#4cfc0f] hover:text-[#4cfc0f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4cfc0f]"
            >
              {copiado ? (
                <>
                  <Check className="w-4 h-4" aria-hidden="true" /> Resumen copiado
                </>
              ) : (
                <>
                  <Share2 className="w-4 h-4" aria-hidden="true" /> Compartir resumen
                </>
              )}
            </button>
          </div>
        </div>

        {showContact && !sent && (
          <div
            id="contacto-motor"
            className="border border-[#242424] bg-[#0E0E0E] p-5 lg:p-6 mt-6 print:hidden"
            data-no-print
          >
            <h3 className="text-lg font-bold text-white">¿A dónde te escribimos?</h3>
            <p className="text-[#8A8A8A] text-[13px] mt-2 leading-relaxed">
              Te contactamos para revisar el diagnóstico. Nada más — no te vamos
              a suscribir a nada.
            </p>
            <form onSubmit={submitContact} className="mt-4 space-y-3">
              <label className="block">
                <span className="text-sm text-white">Nombre</span>
                <input
                  required
                  value={contact.name}
                  onChange={(e) => setContact({ ...contact, name: e.target.value })}
                  className="w-full bg-[#0A0A0A] border border-[#2A2A2A] px-4 py-3 text-[15px] text-white mt-1.5 focus:outline-none focus:border-[#4cfc0f]"
                />
              </label>
              <label className="block">
                <span className="text-sm text-white">Correo</span>
                <input
                  required
                  type="email"
                  value={contact.email}
                  onChange={(e) => setContact({ ...contact, email: e.target.value })}
                  className="w-full bg-[#0A0A0A] border border-[#2A2A2A] px-4 py-3 text-[15px] text-white mt-1.5 focus:outline-none focus:border-[#4cfc0f]"
                />
              </label>
              <label className="block">
                <span className="text-sm text-white">WhatsApp</span>
                <input
                  required
                  type="tel"
                  value={contact.whatsapp}
                  onChange={(e) => setContact({ ...contact, whatsapp: e.target.value })}
                  className="w-full bg-[#0A0A0A] border border-[#2A2A2A] px-4 py-3 text-[15px] text-white mt-1.5 focus:outline-none focus:border-[#4cfc0f]"
                />
              </label>

              {error && (
                <p role="alert" className="text-[#F0B4AA] text-sm leading-relaxed">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={sending}
                className="w-full bg-[#4cfc0f] text-black font-bold px-6 py-3.5 text-sm transition-opacity hover:opacity-90 disabled:opacity-50"
              >
                {/* No dice "agendar": no hay calendario ni confirmación de
                    horario en este flujo. Lo que ocurre de verdad es que el
                    lead llega al equipo y alguien escribe. */}
                {sending ? "Enviando…" : "Enviar y que me contacten"}
              </button>
              <p className="font-mono text-[10px] text-[#8A8A8A] leading-relaxed">
                Tratamos tus datos según nuestro{" "}
                <Link href="/aviso-de-privacidad" className="text-white underline underline-offset-4">
                  aviso de privacidad
                </Link>
                .
              </p>
            </form>
          </div>
        )}

        {sent && (
          <div
            className="border border-[#4cfc0f]/40 bg-[#0E0E0E] p-5 lg:p-6 mt-6 print:hidden"
            role="status"
            data-no-print
          >
            <p className="text-white font-semibold">Listo. Te escribimos pronto.</p>
            <p className="text-[#8A8A8A] text-sm mt-2 leading-relaxed">
              Guarda tu referencia <span className="text-[#4cfc0f]">{diagnosis.ref}</span> por si
              quieres adelantarte.
            </p>
          </div>
        )}

        <div className="flex flex-col sm:flex-row gap-3 mt-6 print:hidden" data-no-print>
          <a
            href={whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="border border-[#2E2E2E] text-white font-semibold px-5 py-3 text-sm text-center transition-colors hover:border-[#4cfc0f] hover:text-[#4cfc0f]"
          >
            {CTA.whatsapp}
          </a>
          <button
            type="button"
            onClick={() => {
              setDiagnosis(null)
              setShowContact(false)
              setSent(false)
              goTo(1)
            }}
            className="border border-[#2E2E2E] text-[#8A8A8A] px-5 py-3 text-sm transition-colors hover:text-white"
          >
            Volver a empezar
          </button>
        </div>
      </div>
    )
  }

  // ── Antes de empezar: qué te llevas ────────────────────────────────────────
  if (intro) {
    return (
      <div ref={topRef} className="max-w-2xl mx-auto px-5 sm:px-6 pt-5 pb-10 lg:pb-14">
        <Link
          href="/"
          className="inline-block font-mono text-[11px] text-[#8A8A8A] hover:text-white transition-colors py-1.5"
        >
          ← {siteConfig.wordmark}
        </Link>

        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#4cfc0f] mt-6">
          Diagnóstico gratis
        </p>
        <h1 className="text-[1.7rem] lg:text-4xl font-bold text-white mt-2 tracking-tight text-balance leading-[1.1]">
          Contesta cinco pasos y sabrás qué resolver hoy y qué puede esperar.
        </h1>
        <p className="text-[#B0B0B0] text-[15px] mt-4 leading-relaxed max-w-prose">
          Sin dejar teléfono ni correo para verlo. Al final lo guardas en PDF o, si quieres, lo
          platicas con un experto.
        </p>

        {origen && (
          <p className="text-[13px] text-[#B0B0B0] mt-5 border-l-2 border-[#4cfc0f] pl-3.5 leading-relaxed">
            Vienes de <span className="text-white font-semibold">{origen.origen.etiqueta}</span>. Dejamos
            marcada la respuesta que probablemente das; la puedes cambiar.
          </p>
        )}

        <div className="mt-7">
          <ResultPreview />
        </div>

        <button
          type="button"
          onClick={empezar}
          className="w-full sm:w-auto bg-[#4cfc0f] text-black font-bold px-7 py-3.5 text-sm mt-7 transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          Empezar mi diagnóstico →
        </button>
        <p className="font-mono text-[10px] text-[#8A8A8A] mt-4 leading-relaxed">
          ¿Solo quieres ver cuánto te cuesta seguir igual?{" "}
          <Link href="/calculadora" className="text-white underline underline-offset-4">
            Usa la calculadora
          </Link>
          .
        </p>
      </div>
    )
  }

  // ── Cuestionario ───────────────────────────────────────────────────────────
  const info = STEPS[step - 1]
  const nota = origen && prefilled.length > 0 ? `Marcamos esto porque vienes de ${origen.origen.etiqueta}. Cámbialo si no aplica.` : undefined
  return (
    <>
      <Progress step={step} resumen={resumen} onBack={step === 1 ? () => setIntro(true) : undefined} />
      <div ref={topRef} className="max-w-2xl mx-auto px-5 sm:px-6 py-8 lg:py-12">
        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#4cfc0f]">
          {info.subtitle}
        </p>
        <h1 className="text-[1.6rem] lg:text-3xl font-bold text-white mt-2 tracking-tight">
          {info.title}
        </h1>

        <div className="mt-8">
          {questionsForStep(step, answers).map((q) => (
            <Field
              key={q.id}
              q={q}
              value={answers[q.id]}
              onChange={(v) => update(q.id, v)}
              nota={prefilled.includes(q.id) ? nota : undefined}
            />
          ))}
        </div>

        <div className="flex items-center justify-between gap-3 pt-4 border-t border-[#1A1A1A]">
          {step > 1 ? (
            <button
              type="button"
              onClick={() => goTo(step - 1)}
              className="text-sm font-semibold text-[#8A8A8A] hover:text-white transition-colors py-3 px-2"
            >
              ← Atrás
            </button>
          ) : (
            <span />
          )}
          <button
            type="button"
            onClick={next}
            disabled={!complete}
            className="bg-[#4cfc0f] text-black font-bold px-7 py-3.5 text-sm transition-opacity hover:opacity-90 disabled:bg-transparent disabled:text-[#9A9A9A] disabled:border disabled:border-[#2A2A2A]"
          >
            {step === STEPS.length ? "Ver mi diagnóstico" : "Continuar →"}
          </button>
        </div>

        <p className="font-mono text-[10px] text-[#8A8A8A] mt-6 leading-relaxed">
          El diagnóstico es gratis y no pedimos tus datos para verlo.
        </p>
      </div>
    </>
  )
}
