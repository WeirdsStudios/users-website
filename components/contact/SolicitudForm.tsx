"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { trackEvent } from "@/lib/analytics/track"

/**
 * Solicitud corta de contacto (D11). Para quien ya sabe qué quiere y no
 * necesita el Diagnóstico. Pide lo mínimo: nombre, una forma de responder y
 * qué necesita. Nada de «presupuesto» ni «empresa» obligatorios.
 */
export default function SolicitudForm({ responseTime }: { responseTime: string | null }) {
  const [v, setV] = useState({ nombre: "", email: "", whatsapp: "", negocio: "", mensaje: "", website: "" })
  const [desde, setDesde] = useState<string | null>(null)
  const [sending, setSending] = useState(false)
  const [ref, setRef] = useState<string | null>(null)
  const [error, setError] = useState("")

  // De qué página venía: `?desde=/soluciones/…` o, si no, el referente interno.
  useEffect(() => {
    try {
      const q = new URLSearchParams(window.location.search).get("desde")
      if (q && q.startsWith("/")) {
        // eslint-disable-next-line react-hooks/set-state-in-effect -- la URL no existe en el render del servidor
        setDesde(q.slice(0, 80))
        return
      }
      const r = document.referrer ? new URL(document.referrer) : null
      if (r && r.host === window.location.host && r.pathname !== "/contacto") setDesde(r.pathname.slice(0, 80))
    } catch {
      /* sin referente */
    }
  }, [])

  const set = (k: keyof typeof v) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setV((p) => ({ ...p, [k]: e.target.value }))

  const enviar = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    if (!v.email.trim() && !v.whatsapp.trim()) {
      setError("Déjanos un WhatsApp o un correo para poder responderte.")
      return
    }
    setSending(true)
    try {
      const res = await fetch("/api/contacto", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...v, desde }),
      })
      if (!res.ok) throw new Error()
      const data = (await res.json()) as { ref?: string }
      setRef(data.ref ?? "CT")
      trackEvent("contact_form_submitted", { surface: "page", cta: "solicitud" })
    } catch {
      setError("No pudimos enviar tu solicitud. Intenta de nuevo o escríbenos por WhatsApp.")
    } finally {
      setSending(false)
    }
  }

  if (ref) {
    return (
      <div role="status" className="border border-[#4cfc0f]/40 bg-[#0E0E0E] p-5 lg:p-6">
        <p className="text-white font-semibold">Listo, recibimos tu solicitud.</p>
        <p className="text-[#B0B0B0] text-sm mt-2 leading-relaxed">
          {responseTime ? `Respondemos ${responseTime}. ` : ""}Tu referencia es{" "}
          <span className="text-[#4cfc0f] font-mono">{ref}</span>.
        </p>
      </div>
    )
  }

  const campo =
    "w-full bg-[#0A0A0A] border border-[#2A2A2A] px-4 py-3 text-[15px] text-white mt-1.5 placeholder:text-[#6E6E6E] focus:outline-none focus:border-[#4cfc0f]"

  return (
    <form onSubmit={enviar} className="space-y-3.5" noValidate>
      {/* Campo trampa: fuera de pantalla y sin foco. Una persona no lo toca. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          No llenes este campo
          <input tabIndex={-1} autoComplete="off" value={v.website} onChange={set("website")} />
        </label>
      </div>

      <label className="block">
        <span className="text-sm text-white">Tu nombre</span>
        <input required autoComplete="name" value={v.nombre} onChange={set("nombre")} className={campo} />
      </label>
      <div className="grid sm:grid-cols-2 gap-3.5">
        <label className="block">
          <span className="text-sm text-white">WhatsApp</span>
          <input type="tel" autoComplete="tel" value={v.whatsapp} onChange={set("whatsapp")} className={campo} />
        </label>
        <label className="block">
          <span className="text-sm text-white">Correo</span>
          <input type="email" autoComplete="email" value={v.email} onChange={set("email")} className={campo} />
        </label>
      </div>
      <p className="font-mono text-[10px] text-[#8A8A8A] -mt-1.5">Con uno de los dos basta.</p>
      <label className="block">
        <span className="text-sm text-white">
          Tu negocio <span className="text-[#8A8A8A]">(opcional)</span>
        </span>
        <input autoComplete="organization" value={v.negocio} onChange={set("negocio")} className={campo} />
      </label>
      <label className="block">
        <span className="text-sm text-white">¿Qué necesitas?</span>
        <textarea
          required
          rows={4}
          maxLength={800}
          value={v.mensaje}
          onChange={set("mensaje")}
          placeholder="Cuéntanos en pocas líneas qué tienes en mente."
          className={`${campo} resize-y`}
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
        {sending ? "Enviando…" : "Enviar solicitud"}
      </button>
      <p className="font-mono text-[10px] text-[#8A8A8A] leading-relaxed">
        Tratamos tus datos según nuestro{" "}
        <Link href="/aviso-de-privacidad" className="text-white underline underline-offset-4">
          aviso de privacidad
        </Link>
        .
      </p>
    </form>
  )
}
