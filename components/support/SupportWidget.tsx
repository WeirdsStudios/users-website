"use client"

import { useState, useEffect, useRef, lazy, Suspense } from "react"
import { usePathname, useRouter } from "next/navigation"

/**
 * Acceso discreto al Centro de Atención desde el resto del sitio.
 *
 * POSICIÓN: abajo a la izquierda. El botón de WhatsApp ya ocupa la esquina
 * derecha; apilarlos ahí dejaba dos círculos flotantes compitiendo por el
 * mismo pulgar. Separados, ninguno tapa al otro ni a los CTA del contenido.
 *
 * CARGA: el motor y la interfaz solo se descargan cuando alguien abre el
 * panel. Mientras tanto el sitio paga un botón, no un chat.
 *
 * DÓNDE NO APARECE: en el Centro completo (sería redundante) y en el Motor de
 * Análisis (es un formulario; un panel flotante estorbaría el flujo).
 */

const SupportChat = lazy(() => import("./SupportChat"))

export const HIDDEN_ON = ["/centro-de-atencion", "/analisis"]

export default function SupportWidget() {
  const panelId = "centro-de-atencion-widget"
  const pathname = usePathname()
  const router = useRouter()
  const [open, setOpen] = useState(false)
  const panelRef = useRef<HTMLDivElement>(null)
  // Quien abrió el panel (el botón de la barra superior): recibe el foco al cerrar.
  const triggerRef = useRef<HTMLElement | null>(null)

  // Plan V1 (decisión de Haza, 2026-11-29): el disparador vive en la barra
  // superior. Este componente solo escucha «users:soporte» y avisa su estado.
  useEffect(() => {
    const onToggle = () => {
      triggerRef.current = document.activeElement as HTMLElement | null
      setOpen((v) => !v)
    }
    window.addEventListener("users:soporte", onToggle)
    return () => window.removeEventListener("users:soporte", onToggle)
  }, [])

  useEffect(() => {
    window.dispatchEvent(new CustomEvent("users:soporte-estado", { detail: { open } }))
  }, [open])

  // Esc cierra y devuelve el foco al disparador.
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false)
        triggerRef.current?.focus()
      }
    }
    document.addEventListener("keydown", onKey)
    return () => document.removeEventListener("keydown", onKey)
  }, [open])

  useEffect(() => {
    if (open) panelRef.current?.focus()
  }, [open])

  if (HIDDEN_ON.some((p) => pathname?.startsWith(p))) return null

  return (
    <>
      {open && (
        <div
          id={panelId}
          ref={panelRef}
          tabIndex={-1}
          role="dialog"
          aria-modal="false"
          aria-label="Centro de Atención USERS"
          className="fixed z-50 bg-[#0A0A0A] border border-[#2A2A2A] shadow-[0_8px_40px_rgba(0,0,0,0.6)] flex flex-col
                     inset-x-3 top-[4.25rem] bottom-3
                     sm:inset-x-auto sm:right-4 lg:right-6 sm:bottom-auto sm:top-[4.75rem] sm:w-[26rem] sm:h-[min(34rem,calc(100dvh-6.5rem))]"
        >
          <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-[#1F1F1F] shrink-0">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#4cfc0f]">
              Centro de Atención
            </p>
            <button
              type="button"
              onClick={() => {
                setOpen(false)
                triggerRef.current?.focus()
              }}
              aria-label="Cerrar el Centro de Atención"
              className="text-[#8A8A8A] hover:text-white transition-colors px-2 py-2 text-sm leading-none"
            >
              <span aria-hidden="true">✕</span>
            </button>
          </div>

          <div className="flex-1 min-h-0">
            <Suspense
              fallback={
                <p className="p-4 font-mono text-[11px] text-[#8A8A8A]">
                  Abriendo el Centro…
                </p>
              }
            >
              <SupportChat
                surface="widget"
                onRequestFullCenter={() => router.push("/centro-de-atencion")}
              />
            </Suspense>
          </div>
        </div>
      )}

    </>
  )
}
