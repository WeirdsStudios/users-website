import type { Metadata } from "next"
import { Archivo, DM_Sans, JetBrains_Mono } from "next/font/google"
import localFont from "next/font/local"
import "./globals.css"
import SmoothScroll from "@/components/site/SmoothScroll"
import PrivateAwareUtilities from "@/components/site/PrivateAwareUtilities"
import { siteConfig } from "@/lib/site-config"

/**
 * `optional` y no `swap`.
 *
 * Con `swap`, en una conexión lenta el H1 se pinta con la fuente de sistema y
 * al llegar DM Sans cambia el número de líneas del titular: medido en Slow 4G
 * daba CLS 0.170, muy por encima del umbral de 0.1. El ajuste automático de
 * métricas no lo evita, porque una vez que cambia el conteo de líneas ninguna
 * corrección de tamaño lo compensa.
 *
 * `optional` le da al navegador una ventana breve: si la fuente llega a
 * tiempo se usa, y si no, esa carga se queda con la de sistema y NO reflowa.
 * A partir de la segunda página ya está en caché. Se prefiere una primera
 * visita lenta con tipografía de sistema a que el titular salte bajo el dedo
 * de alguien que acaba de llegar desde un anuncio.
 */
const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "optional",
})

/**
 * La variable --font-mono existía en globals.css pero apuntaba a una fuente
 * que nunca se cargó, así que todo lo "técnico" caía al monoespaciado del
 * sistema. JetBrains Mono da el carácter de ingeniería a índices, etiquetas
 * y datos, que es donde vive la personalidad de la marca.
 */
const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "optional",
  weight: ["400", "500", "700"],
})

/**
 * Tipografía del rediseño v2 (REDESIGN_BRIEF_v2 §8). Instaladas pero inertes:
 * `preload: false` y ningún componente las usa todavía, así que hoy no se
 * descarga ni un byte. El slice que las adopte activa el preload.
 *
 * Big Shoulders va alojada en el repo y no vía next/font/google porque
 * next/font no puede fijar un eje: sin `axes` sirve la óptica de texto
 * (opsz 14) y con `axes: ["opsz"]` el rango completo (57 KB). La instancia
 * fija de rótulo (opsz 72 · 800 · latin) pesa 14 KB. Licencia OFL junto al
 * archivo. El subconjunto latin cubre el español (á é í ó ú ñ ü ¿ ¡).
 */
const bigShoulders = localFont({
  src: "./fonts/big-shoulders-rotulo-800-latin.woff2",
  weight: "800",
  style: "normal",
  variable: "--ff-rotulo",
  display: "optional",
  preload: false,
  fallback: ["Arial Narrow", "Arial", "sans-serif"],
})

/** Archivo variable, solo eje wght (34 KB). Sin eje wdth: sumaría 54 KB. */
const archivo = Archivo({
  subsets: ["latin"],
  variable: "--ff-texto",
  display: "optional",
  preload: false,
})

const TITLE = "users.mx — Desarrollo web y software para PyMEs en México"

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: TITLE,
  description: siteConfig.description,
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    apple: [{ url: "/apple-icon", type: "image/png", sizes: "180x180" }],
  },
  openGraph: {
    title: TITLE,
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: siteConfig.wordmark,
    locale: siteConfig.locale,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: siteConfig.description,
  },
  alternates: { canonical: "/" },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "LocalBusiness"],
        name: siteConfig.wordmark,
        legalName: siteConfig.name,
        description: siteConfig.description,
        url: siteConfig.url,
        email: siteConfig.contact.email,
        telephone: siteConfig.contact.telephone,
        logo: `${siteConfig.url}/logos/imagotipo_user.svg`,
        address: {
          "@type": "PostalAddress",
          addressLocality: siteConfig.contact.city,
          addressRegion: siteConfig.contact.city,
          addressCountry: siteConfig.contact.country,
        },
        areaServed: ["Ciudad de México", "Estado de México", "México"],
      }
    ],
  }

  return (
    <html
      lang="es"
      className={`${dmSans.variable} ${jetbrainsMono.variable} ${bigShoulders.variable} ${archivo.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col font-sans antialiased bg-white text-[#0A0A0A]">
        {/* Salto al contenido: invisible hasta recibir foco por teclado.
            Primer elemento enfocable de la página, antes del header fijo. */}
        <a href="#contenido" className="skip-link">
          Saltar al contenido
        </a>
        <SmoothScroll />
        {children}
        <PrivateAwareUtilities />
      </body>
    </html>
  )
}
