"use client"

import { useState, useEffect, useRef } from "react"
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { ArrowRight } from "lucide-react"
import { getWhatsAppLink } from "@/lib/whatsapp"
import { CTA } from "@/lib/cta"
import { HIDDEN_ON as SIN_WIDGET } from "@/components/support/SupportWidget"

/**
 * Barra superior (plan V1, rediseño pedido por Haza el 2026-11-29).
 *
 * Siempre oscura: transparente sobre el hero y, al bajar, negro translúcido
 * con desenfoque y una línea fina. Antes se volvía blanca y rompía con el
 * resto del sitio. La página actual se marca con una línea verde y
 * aria-current.
 *
 * Menú móvil a pantalla completa, también oscuro: destinos grandes y
 * numerados, las dos acciones principales y los enlaces secundarios (Ayuda,
 * Centro de Atención, Blog). Escape cierra y devuelve el foco al botón, y lo
 * que queda detrás se marca `inert` (C13).
 */
const navLinks = [
  { label: "Soluciones", href: "/soluciones" },
  { label: "Consultoría", href: "/consultoria" },
  { label: "Proyectos", href: "/proyectos" },
  { label: "Nosotros", href: "/nosotros" },
  { label: "Contacto", href: "/contacto" },
]

const secundarios = [
  { label: "Central de Ayuda", href: "/ayuda" },
  { label: "Centro de Atención", href: "/centro-de-atencion" },
  { label: "Blog", href: "/blog" },
]

const SoporteIcono = () => (
  <svg viewBox="0 0 14 14" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" aria-hidden="true">
    <path d="M2 3.4h10M2 6.4h7" />
    <path d="M2 9.4h4" stroke="#4cfc0f" />
  </svg>
)

function esActual(pathname: string | null, href: string) {
  if (!pathname) return false
  return pathname === href || pathname.startsWith(`${href}/`)
}

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const headerRef = useRef<HTMLElement>(null)
  const botonRef = useRef<HTMLButtonElement>(null)
  const pathname = usePathname()
  const [soporteAbierto, setSoporteAbierto] = useState(false)

  // El panel del Centro de Atención avisa si está abierto (aria-expanded).
  useEffect(() => {
    const onEstado = (e: Event) => setSoporteAbierto(Boolean((e as CustomEvent).detail?.open))
    window.addEventListener("users:soporte-estado", onEstado)
    return () => window.removeEventListener("users:soporte-estado", onEstado)
  }, [])

  const enRuta = (lista: string[]) => lista.some((r) => pathname?.startsWith(r))
  const conWidget = !enRuta(SIN_WIDGET)

  /**
   * Acceso rápido (decisión de Haza, 2026-11-30): «Soy cliente» vive en la
   * barra. WhatsApp volvió a ser el botón flotante de siempre. En móvil va al
   * centro; en escritorio, junto al botón principal.
   */
  const accesos = (
    <div className="flex items-center gap-2">
      {conWidget ? (
        <button
          type="button"
          onClick={() => {
            setMenuOpen(false)
            window.dispatchEvent(new Event("users:soporte"))
          }}
          aria-expanded={soporteAbierto}
          aria-controls="centro-de-atencion-widget"
          aria-label={soporteAbierto ? "Cerrar el Centro de Atención" : "Soy cliente USERS: abrir el Centro de Atención"}
          className={`inline-flex h-9 items-center gap-2 rounded-full border px-3 text-[12px] font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4cfc0f] ${
            soporteAbierto ? "border-[#4cfc0f]/60 text-[#4cfc0f]" : "border-white/15 text-white hover:border-[#4cfc0f]/60 hover:text-[#4cfc0f]"
          }`}
        >
          <SoporteIcono />
          <span className="whitespace-nowrap lg:hidden xl:inline">{soporteAbierto ? "Cerrar" : "Soy cliente"}</span>
        </button>
      ) : (
        <Link
          href="/centro-de-atencion"
          aria-label="Soy cliente USERS: ir al Centro de Atención"
          className="inline-flex h-9 items-center gap-2 rounded-full border border-white/15 px-3 text-[12px] font-semibold text-white hover:border-[#4cfc0f]/60 hover:text-[#4cfc0f]"
        >
          <SoporteIcono />
          <span className="whitespace-nowrap lg:hidden xl:inline">Soy cliente</span>
        </Link>
      )}
    </div>
  )

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24)
    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [menuOpen])

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false)
        botonRef.current?.focus()
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [menuOpen])

  useEffect(() => {
    if (!menuOpen || !headerRef.current) return
    const inertes: Element[] = []
    let nodo: Element | null = headerRef.current
    while (nodo && nodo !== document.body) {
      const padre: HTMLElement | null = nodo.parentElement
      if (!padre) break
      for (const hermano of Array.from(padre.children)) {
        if (hermano !== nodo && !hermano.hasAttribute("inert") && hermano.tagName !== "SCRIPT") {
          hermano.setAttribute("inert", "")
          inertes.push(hermano)
        }
      }
      nodo = padre
    }
    return () => inertes.forEach((el) => el.removeAttribute("inert"))
  }, [menuOpen])

  const solid = scrolled || menuOpen

  return (
    <header
      ref={headerRef}
      className={`fixed top-0 left-0 right-0 ${menuOpen ? "z-[70]" : "z-50"} transition-[background-color,border-color,backdrop-filter] duration-300 border-b ${
        solid
          ? "bg-[#0A0A0A]/85 backdrop-blur-md border-white/[0.08]"
          : "bg-transparent border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className={`flex items-center justify-between transition-[height] duration-300 ${solid ? "h-14 lg:h-16" : "h-16 lg:h-20"}`}>
          <Link
            href="/"
            aria-label="USERS — inicio"
            className="flex items-center shrink-0 py-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4cfc0f]"
            onClick={() => setMenuOpen(false)}
          >
            <Image
              src="/logos/imagotipo_user.svg"
              alt=""
              width={120}
              height={32}
              className="h-7 lg:h-8 w-auto"
              priority
            />
          </Link>

          {/* Escritorio */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Principal">
            {navLinks.map((link) => {
              const actual = esActual(pathname, link.href)
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  aria-current={actual ? "page" : undefined}
                  className={`relative px-3.5 py-2 text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4cfc0f] after:absolute after:left-3.5 after:right-3.5 after:-bottom-px after:h-0.5 after:bg-[#4cfc0f] after:transition-transform after:origin-left ${
                    actual ? "text-white after:scale-x-100" : "text-[#A3A3A3] hover:text-white after:scale-x-0 hover:after:scale-x-100"
                  }`}
                >
                  {link.label}
                </Link>
              )
            })}
          </nav>

          {/* Móvil: accesos rápidos al centro. */}
          <div className="lg:hidden">{accesos}</div>

          <div className="hidden lg:flex items-center gap-3">
            {accesos}
            <Link
              href="/analisis"
              className="group inline-flex items-center gap-2 bg-[#4cfc0f] text-black px-4 py-2.5 text-sm font-bold transition-shadow hover:shadow-[0_0_24px_rgba(76,252,15,0.35)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              {CTA.analizar}
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
          </div>

          {/* Botón del menú móvil: dos líneas que forman una X. 44 px de área. */}
          <button
            ref={botonRef}
            className="lg:hidden relative w-11 h-11 -mr-2 text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4cfc0f]"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={menuOpen}
            aria-controls="menu-movil"
          >
            <span
              aria-hidden="true"
              className={`absolute left-[10px] block w-6 h-0.5 bg-current transition-all duration-300 ${
                menuOpen ? "top-[21px] rotate-45" : "top-[17px]"
              }`}
            />
            <span
              aria-hidden="true"
              className={`absolute left-[10px] block h-0.5 bg-current transition-all duration-300 ${
                menuOpen ? "top-[21px] w-6 -rotate-45" : "top-[25px] w-4"
              }`}
            />
          </button>
        </div>
      </div>

      {/* Menú móvil a pantalla completa */}
      {menuOpen && (
        <div
          id="menu-movil"
          className="lg:hidden bg-[#0A0A0A] h-[calc(100dvh-3.5rem)] overflow-y-auto"
        >
          <nav className="px-5 sm:px-6 pt-4 pb-10 flex flex-col min-h-full" aria-label="Principal móvil">
            <ul>
              {navLinks.map((link, i) => {
                const actual = esActual(pathname, link.href)
                return (
                  <li key={link.label} className="border-b border-white/[0.08]">
                    <Link
                      href={link.href}
                      aria-current={actual ? "page" : undefined}
                      className="group flex items-baseline gap-4 py-4"
                      onClick={() => setMenuOpen(false)}
                    >
                      <span className="font-mono text-[11px] text-[#4cfc0f] tnum w-6">0{i + 1}</span>
                      <span className={`text-[1.65rem] font-bold tracking-tight ${actual ? "text-[#4cfc0f]" : "text-white"}`}>
                        {link.label}
                      </span>
                      <ArrowRight className="ml-auto size-5 self-center text-[#5A5A5A] group-hover:text-white" aria-hidden="true" />
                    </Link>
                  </li>
                )
              })}
            </ul>

            <div className="grid gap-3 mt-8">
              <Link
                href="/analisis"
                className="bg-[#4cfc0f] text-black text-center font-bold px-5 py-4 text-base"
                onClick={() => setMenuOpen(false)}
              >
                {CTA.analizar}
              </Link>
              <a
                href={getWhatsAppLink("hero")}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-white/20 text-white text-center font-semibold px-5 py-4 text-base"
                onClick={() => setMenuOpen(false)}
              >
                {CTA.whatsapp}
              </a>
            </div>

            <ul className="mt-auto pt-10 flex flex-wrap gap-x-6 gap-y-1 text-sm text-[#8A8A8A]">
              {secundarios.map((s) => (
                <li key={s.href}>
                  <Link
                    href={s.href}
                    className="inline-flex items-center gap-1 min-h-11 hover:text-white"
                    onClick={() => setMenuOpen(false)}
                  >
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      )}
    </header>
  )
}
