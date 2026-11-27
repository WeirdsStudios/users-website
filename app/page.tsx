import Header from "@/components/site/Header"
import Footer from "@/components/site/Footer"
import Hero from "@/components/sections/Hero"
import FranjaPrueba from "@/components/sections/FranjaPrueba"
import QueNecesitas from "@/components/sections/QueNecesitas"
import Capas from "@/components/sections/Capas"
import Niveles from "@/components/sections/Niveles"
import ConsultoriaTeaser from "@/components/sections/ConsultoriaTeaser"
import DiagnosticoBanner from "@/components/sections/DiagnosticoBanner"
import AcordamosPorEscrito from "@/components/sections/AcordamosPorEscrito"
import CasosHome from "@/components/sections/CasosHome"
import ComoTrabajamos from "@/components/sections/ComoTrabajamos"
import Equipo from "@/components/sections/Equipo"
import CentroAtencion from "@/components/sections/CentroAtencion"
import MotorCTA from "@/components/sections/MotorCTA"
import Testimonials from "@/components/sections/Testimonials"
import PreguntasFrecuentes from "@/components/sections/PreguntasFrecuentes"
import FinalCTA from "@/components/sections/FinalCTA"
import AuthHashRedirect from "@/components/auth/AuthHashRedirect"
import type { Metadata } from "next"
import { ogComun } from "@/lib/site-config"

/** Title y description de la home (COPY_DECK_V2 §2.13). */
const TITLE = "USERS — Sitios web y software para vender más y operar mejor"
const DESCRIPTION =
  "Sitios web, plataformas y apps para negocios mexicanos que quieren vender más y operar mejor. Precios con IVA incluido y propuesta por escrito antes de empezar."

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: { ...ogComun, title: TITLE, description: DESCRIPTION, url: "/" },
  twitter: { title: TITLE, description: DESCRIPTION },
}

/**
 * Orden de la home (COPY_DECK_V2 §2):
 *   Hero · Franja de prueba · ¿Qué necesitas? · Cómo construimos (Capas) ·
 *   Cómo empezamos (Niveles) · Consultoría · Banner del diagnóstico
 *   gratuito (C18) · Lo acordamos por escrito ·
 *   Casos · Así es trabajar con nosotros · Quién lo construye (Equipo) ·
 *   Después de publicar (CentroAtencion) · Motor · Testimonios ·
 *   Preguntas frecuentes · Cierre
 *
 * El recorrido va de lo que el cliente quiere lograr («¿Qué necesitas?») a
 * cómo se construye, cuánto cuesta, qué queda por escrito y la prueba de que
 * el trabajo existe; después, quién lo hace y qué pasa al terminar.
 *
 * ProductosUsers salió de la home en PLAN_FOTOS_V1 · A1; el componente se
 * conserva.
 */
export default function HomePage() {
  return (
    <>
      <AuthHashRedirect />
      <Header />
      <main id="contenido">
        <Hero />
        <FranjaPrueba />
        <QueNecesitas />
        <Capas />
        <Niveles />
        <ConsultoriaTeaser />
        <DiagnosticoBanner />
        <AcordamosPorEscrito />
        <CasosHome />
        <ComoTrabajamos />
        <Equipo />
        <CentroAtencion />
        <MotorCTA />
        <Testimonials />
        <PreguntasFrecuentes />
        <FinalCTA />
      </main>
      <Footer />
    </>
  )
}
