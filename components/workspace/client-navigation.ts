import type { WorkspaceLink } from "./navigation"

export function clientNavigation(slug?: string): WorkspaceLink[] {
  return slug ? [
    { label: "Inicio", href: `/cuenta/${slug}`, match: [`/cuenta/${slug}`], icon: "home", mobile: true },
    { label: "Avances", href: `/cuenta/${slug}#entregas`, icon: "projects", mobile: true },
    { label: "Facturas", href: `/cuenta/${slug}#facturas`, icon: "quotes", mobile: true },
    { label: "Soporte", href: `/cuenta/${slug}#soporte`, icon: "support", mobile: true },
    { label: "Operación del negocio", href: `/cuenta/${slug}/negocio`, icon: "dashboard" },
    { label: "Mis organizaciones", href: "/cuenta", icon: "organization" },
    { label: "Expedientes", href: "/cuenta/expedientes", icon: "quotes" },
    { label: "App y avisos", href: "/cuenta/avisos", icon: "alerts" },
  ] : [
    { label: "Mi cuenta", href: "/cuenta", icon: "home", mobile: true },
    { label: "Expedientes", href: "/cuenta/expedientes", icon: "quotes" },
    { label: "App y avisos", href: "/cuenta/avisos", icon: "alerts", mobile: true },
  ]
}

export function businessNavigation(slug: string): WorkspaceLink[] {
  const base = `/cuenta/${slug}/negocio`
  return [
    { label: "Operación", href: base, match: [base], icon: "dashboard", mobile: true },
    { label: "Catálogo", href: `${base}/catalogo`, icon: "package", mobile: true },
    { label: "Clientes", href: `${base}/clientes`, icon: "people" },
    { label: "Cotizaciones", href: `${base}/cotizaciones`, icon: "quotes" },
    { label: "Ventas", href: `${base}/ventas`, icon: "checkout", mobile: true },
    { label: "Portal USERS", href: `/cuenta/${slug}`, match: [`/cuenta/${slug}`], icon: "home", mobile: true },
    { label: "Mis organizaciones", href: "/cuenta", icon: "organization" },
    { label: "Expedientes", href: "/cuenta/expedientes", icon: "quotes" },
    { label: "App y avisos", href: "/cuenta/avisos", icon: "alerts" },
  ]
}
