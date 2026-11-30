"use client"

import { usePathname } from "next/navigation"
import Analytics from "@/components/analytics/Analytics"
import ConsentBanner from "@/components/consent/ConsentBanner"
import SupportWidget, { HIDDEN_ON } from "@/components/support/SupportWidget"

const PRIVATE_PREFIXES = ["/acceso", "/auth", "/crm", "/cuenta"]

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
  // WhatsApp y «Soy cliente» viven en la barra superior (plan V1).
  const hayFlotantes = !oculto(HIDDEN_ON)

  return (
    <>
      {hayFlotantes && (
        <SupportWidget />
      )}
      <Analytics />
      <ConsentBanner />
    </>
  )
}
