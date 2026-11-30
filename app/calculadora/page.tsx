import type { Metadata } from "next"
import { siteConfig, defaultOgImage } from "@/lib/site-config"
import CalculadoraClient from "./CalculadoraClient"

export const metadata: Metadata = {
  title: "¿Cuánto te cuesta seguir trabajando igual? — users.mx",
  description:
    "Calculadora con tus propios números: cuánto vale el tiempo que dedicas a tareas a mano y las ventas que se te escapan. Sin dejar datos.",
  alternates: { canonical: "/calculadora" },
  openGraph: {
    images: [defaultOgImage],
    title: "¿Cuánto te cuesta seguir trabajando igual? — users.mx",
    description: "Pon tus números y mira cuánto pesa lo que haces a mano. Resultado hipotético, sin dejar datos.",
    url: `${siteConfig.url}/calculadora`,
  },
}

export default function CalculadoraPage() {
  return (
    <main id="contenido" className="bg-[#0A0A0A] min-h-dvh">
      <CalculadoraClient />
    </main>
  )
}
