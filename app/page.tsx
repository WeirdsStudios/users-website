import Header from "@/components/site/Header"
import Footer from "@/components/site/Footer"
import Hero from "@/components/sections/Hero"
import QueNecesitas from "@/components/sections/QueNecesitas"
import Niveles from "@/components/sections/Niveles"
import CasosHome from "@/components/sections/CasosHome"
import ComoTrabajamos from "@/components/sections/ComoTrabajamos"
import Equipo from "@/components/sections/Equipo"
import Testimonials from "@/components/sections/Testimonials"
import PreguntasFrecuentes from "@/components/sections/PreguntasFrecuentes"
import FinalCTA from "@/components/sections/FinalCTA"
import AuthHashRedirect from "@/components/auth/AuthHashRedirect"
import type { Metadata } from "next"
import { ogComun, siteConfig } from "@/lib/site-config"

/** Title y description de la home (COPY_DECK_V2 §2.13). */
const TITLE = "USERS — Que tu página web también trabaje por tu negocio"
const DESCRIPTION =
  `Sitios web que cotizan, venden o agendan por tu negocio, con panel para administrarlo. Desde ${siteConfig.pricing.startingPriceLabel} con IVA y propuesta por escrito.`

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: { ...ogComun, title: TITLE, description: DESCRIPTION, url: "/" },
  twitter: { title: TITLE, description: DESCRIPTION },
}

/**
 * Orden de la home (PLAN_OPTIMIZACION_V1, fase 2 — 9 bloques):
 *   1 Hero (tesis, precio y 60/40) · 2 ¿Qué necesitas? («Empieza por aquí»,
 *   incluye Consultoría y el diagnóstico) · 3 Niveles («Cómo empezamos») ·
 *   4 Prueba: casos y testimonios · 5 Cómo trabajamos · 6 Quién lo construye
 *   (sin la fila de expertos) · 7 Preguntas frecuentes · 8 Cierre.
 *
 * Decisión de Haza (2026-11-29): «Por qué USERS» y «Lo acordamos por escrito»
 * viven en /soluciones; «Los expertos que nos acompañan», en /nosotros.
 *
 * Salieron de la home y se conservan: FranjaPrueba, Capas, ConsultoriaTeaser,
 * DiagnosticoBanner, CentroAtencion (vive en /ayuda#soporte) y MotorCTA.
 * Decisión de Haza (2026-11-29): lo que ofrecemos va antes del portafolio.
 */
export default function HomePage() {
  return (
    <>
      <AuthHashRedirect />
      <Header />
      <main id="contenido">
        <Hero />
        <QueNecesitas />
        <Niveles />
        <CasosHome />
        <Testimonials />
        <ComoTrabajamos />
        <Equipo />
        <PreguntasFrecuentes />
        <FinalCTA />
      </main>
      <Footer />
    </>
  )
}
