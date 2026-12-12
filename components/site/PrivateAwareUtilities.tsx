"use client"

import { usePathname } from "next/navigation"
import Analytics from "@/components/analytics/Analytics"
import ConsentBanner from "@/components/consent/ConsentBanner"
import SupportWidget, { HIDDEN_ON } from "@/components/support/SupportWidget"
import WhatsAppButton, { OCULTO_EN } from "@/components/site/WhatsAppButton"

const PRIVATE_PREFIXES = ["/acceso", "/auth", "/crm", "/admin", "/cuenta", "/verificar"]

export default function PrivateAwareUtilities() {
  const pathname = usePathname()
  if (PRIVATE_PREFIXES.some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`))) {
    return null
  }

  // Los dos flotantes van dentro de un landmark (C14, regla «region» de
  // axe). El <aside> no tiene estilos: sus hijos son fixed y conservan
  // posición, foco y etiquetas. Si en la ruta no se muestra ninguno (el
  // Motor), no se pinta un landmark vacío.
  const oculto = (lista: string[]) => lista.some((r) => pathname?.startsWith(r))
  // «Soy cliente» vive en la barra superior; WhatsApp vuelve a ser el botón
  // flotante (decisión de Haza, 2026-11-30). El Motor lo oculta (OCULTO_EN).
  const hayFlotantes = !oculto(HIDDEN_ON) || !oculto(OCULTO_EN)

  return (
    <>
      {hayFlotantes && (
        <aside aria-label="Accesos rápidos">
          {!oculto(HIDDEN_ON) && <SupportWidget />}
          <WhatsAppButton />
        </aside>
      )}
      <Analytics />
      <ConsentBanner />
    </>
  )
}
