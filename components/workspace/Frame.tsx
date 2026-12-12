import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import type { ReactNode } from "react"
import { WorkspaceNav, type WorkspaceLink } from "./navigation"
import "./workspace.css"

export function WorkspaceFrame({ email, home, area, links, name, children }: {
  email: string; home: string; area: "admin" | "cuenta"; links: WorkspaceLink[]; name: string; children: ReactNode
}) {
  return (
    <div className="users-workspace">
      <WorkspaceNav email={email} home={home} area={area} links={links} name={name} />
      <main className="workspace-main" id="contenido">{children}</main>
    </div>
  )
}

export function WorkspaceHeading({ title, description, eyebrow, action }: {
  title: string; description?: string; eyebrow?: string; action?: ReactNode
}) {
  return (
    <header className="workspace-heading">
      <div>
        {eyebrow && <p className="workspace-eyebrow">{eyebrow}</p>}
        <h1>{title}</h1>
        {description && <p className="workspace-description">{description}</p>}
      </div>
      {action}
    </header>
  )
}

export function WorkspaceCard({ id, title, description, children, action, className = "" }: {
  id?: string; title: string; description?: string; children: ReactNode; action?: ReactNode; className?: string
}) {
  return (
    <section id={id} className={`workspace-card ${className}`}>
      <div className="workspace-card-heading"><div><h2>{title}</h2>{description && <p>{description}</p>}</div>{action}</div>
      {children}
    </section>
  )
}

export function WorkspaceLinkTo({ href, children }: { href: string; children: ReactNode }) {
  return <Link className="workspace-link" href={href} prefetch={false}>{children}<ArrowUpRight size={15} aria-hidden="true" /></Link>
}
