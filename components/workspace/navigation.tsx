"use client"

import { useEffect, useRef } from "react"
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import {
  ArrowUpRight, Bell, BriefcaseBusiness, Building2, CalendarDays, ChevronDown, CircleHelp,
  ClipboardList, Ellipsis, FileText, House, Inbox, Layers3, LayoutGrid, LogOut,
  Package, ShoppingBag, Users, type LucideIcon,
} from "lucide-react"
import { signOut } from "@/app/acceso/actions"

const icons = {
  home: House, inbox: Inbox, calendar: CalendarDays, organization: Building2, people: Users,
  sales: BriefcaseBusiness, projects: Layers3, quotes: FileText, support: CircleHelp, alerts: Bell,
  package: Package, checkout: ShoppingBag, dashboard: LayoutGrid, tasks: ClipboardList,
} satisfies Record<string, LucideIcon>

export type WorkspaceLink = { href: string; label: string; icon: keyof typeof icons; mobile?: boolean; match?: string[] }

function matches(pathname: string, item: WorkspaceLink) {
  if (item.href.includes("#")) return false
  return (item.match ?? [item.href]).some((href) =>
    pathname === href || (href !== "/admin" && href !== "/crm" && href !== "/cuenta" && !item.match && pathname.startsWith(`${href}/`)),
  )
}

export function WorkspaceNav({ home, links, email, name, area }: {
  home: string; links: WorkspaceLink[]; email: string; name: string; area: "admin" | "cuenta";
}) {
  const pathname = usePathname()
  const menu = useRef<HTMLDetailsElement>(null)
  const profile = useRef<HTMLDetailsElement>(null)
  const mobile = links.filter((item) => item.mobile)
  const alerts = area === "admin" ? "/admin/avisos" : "/cuenta/avisos"

  useEffect(() => {
    menu.current?.removeAttribute("open")
    profile.current?.removeAttribute("open")
  }, [pathname])

  function navLink(item: WorkspaceLink) {
    const Icon = icons[item.icon]
    const active = matches(pathname, item)
    return (
      <Link href={item.href} key={item.href} aria-current={active ? "page" : undefined} prefetch={false}
        onClick={() => menu.current?.removeAttribute("open")} className="workspace-nav-link">
        <Icon size={19} strokeWidth={1.8} aria-hidden="true" />
        <span>{item.label}</span>
      </Link>
    )
  }

  return (
    <>
      <header className="workspace-topbar">
        <Link href={home} className="workspace-brand" aria-label="Inicio de USERS">
          <span className="workspace-brand-mark"><Image src="/users-app/icon-192.png" width={33} height={33} alt="" priority /></span>
          <span>USERS</span>
        </Link>
        <div className="workspace-top-context">{name}</div>
        <div className="workspace-top-actions">
          <Link aria-label="Avisos" href={alerts} prefetch={false} className="workspace-tool"><Bell size={19} aria-hidden="true" /></Link>
          <details className="workspace-menu" ref={profile}>
            <summary className="workspace-profile" aria-label="Opciones de cuenta">
              <span className="workspace-avatar">{email.trim().charAt(0).toUpperCase()}</span>
              <ChevronDown size={14} aria-hidden="true" />
            </summary>
            <div className="workspace-popover">
              <p className="workspace-menu-email">{email}</p>
              <Link href={alerts} prefetch={false}><Bell size={17} aria-hidden="true" /> App y avisos</Link>
              <Link href="/"><ArrowUpRight size={17} aria-hidden="true" /> Sitio público</Link>
              <form action={signOut}><button type="submit"><LogOut size={17} aria-hidden="true" /> Cerrar sesión</button></form>
            </div>
          </details>
        </div>
      </header>
      <aside className="workspace-rail">
        <nav aria-label="Navegación principal">{links.map(navLink)}</nav>
      </aside>
      <nav className="workspace-bottom" aria-label="Navegación móvil">
        {mobile.map(navLink)}
        <details className="workspace-menu" ref={menu}>
          <summary className="workspace-nav-link"><Ellipsis size={22} aria-hidden="true" /><span>Más</span></summary>
          <div className="workspace-popover workspace-more">
            {links.filter((item) => !item.mobile).map(navLink)}
            {mobile.length === links.length && <Link href={alerts} prefetch={false}><Bell size={18} aria-hidden="true" /> App y avisos</Link>}
          </div>
        </details>
      </nav>
    </>
  )
}
