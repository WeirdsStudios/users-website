import type { ReactNode } from "react"
import { WorkspaceFrame, WorkspaceHeading } from "@/components/workspace/Frame"
import type { WorkspaceLink } from "@/components/workspace/navigation"

const navigation: WorkspaceLink[] = [
  { label: "Hoy", icon: "home", href: "/admin", match: ["/admin", "/crm"], mobile: true },
  { label: "Agenda", icon: "calendar", href: "/admin/agenda", mobile: true },
  { label: "Bandeja", icon: "inbox", href: "/admin/bandeja", mobile: true },
  { label: "Proyectos", icon: "projects", href: "/admin/proyectos", match: ["/admin/proyectos", "/crm/proyectos"], mobile: true },
  { label: "Ventas", icon: "sales", href: "/admin/oportunidades", match: ["/admin/oportunidades", "/crm/oportunidades"] },
  { label: "Leads", icon: "people", href: "/admin/leads", match: ["/admin/leads", "/crm/leads"] },
  { label: "Empresas", icon: "organization", href: "/admin/empresas", match: ["/admin/empresas", "/crm/empresas"] },
  { label: "Cotizaciones", icon: "quotes", href: "/admin/cotizaciones", match: ["/admin/cotizaciones", "/crm/cotizaciones"] },
  { label: "Atención a clientes", icon: "support", href: "/admin/clientes", match: ["/admin/clientes", "/crm/clientes"] },
  { label: "Expedientes", icon: "quotes", href: "/admin/expedientes" },
  { label: "App y avisos", icon: "alerts", href: "/admin/avisos" },
]

export function CrmShell({ email, title, description, children, eyebrow, action }: {
  email: string; title: string; description?: string; children: ReactNode; eyebrow?: string; action?: ReactNode
}) {
  return (
    <WorkspaceFrame email={email} name="Operación de agencia" home="/admin" area="admin" links={navigation}>
      <WorkspaceHeading title={title} description={description} eyebrow={eyebrow} action={action} />
      {children}
    </WorkspaceFrame>
  )
}

export function CrmCard({ children, id }: { children: ReactNode; id?: string }) {
  return <section id={id} className="scroll-mt-24 rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm shadow-zinc-200/40 sm:p-6">{children}</section>
}

export function CrmEmpty({ children }: { children: ReactNode }) {
  return <p className="rounded-2xl border border-dashed border-zinc-300 bg-white px-5 py-8 text-sm leading-6 text-zinc-500">{children}</p>
}

export function CrmField({
  label,
  name,
  type = "text",
  required = false,
  placeholder,
  defaultValue,
}: {
  label: string
  name: string
  type?: string
  required?: boolean
  placeholder?: string
  defaultValue?: string
}) {
  return (
    <label className="grid gap-1 text-xs font-medium text-zinc-700">
      {label}
      <input
        className="rounded-xl border border-zinc-300 bg-white px-3 py-2.5 text-sm font-normal text-zinc-950 outline-none transition placeholder:text-zinc-400 focus:border-zinc-950 focus:ring-2 focus:ring-zinc-950/10"
        name={name}
        defaultValue={defaultValue}
        placeholder={placeholder}
        required={required}
        type={type}
        step={type === "number" ? "0.01" : undefined}
        min={type === "number" ? 0 : undefined}
      />
    </label>
  )
}

export function CrmSelect({
  label,
  name,
  options,
  defaultValue,
}: {
  label: string
  name: string
  options: ReadonlyArray<readonly [string, string]>
  defaultValue?: string
}) {
  return (
    <label className="grid gap-1 text-xs font-medium text-zinc-700">
      {label}
      <select className="rounded-xl border border-zinc-300 bg-white px-3 py-2.5 text-sm font-normal text-zinc-950 outline-none transition focus:border-zinc-950 focus:ring-2 focus:ring-zinc-950/10" defaultValue={defaultValue} name={name}>
        {options.map(([value, optionLabel]) => <option key={value} value={value}>{optionLabel}</option>)}
      </select>
    </label>
  )
}

export function CrmSubmit({ children = "Guardar" }: { children?: ReactNode }) {
  return <button className="rounded-xl bg-zinc-950 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-zinc-800 focus:outline-none focus:ring-2 focus:ring-zinc-950 focus:ring-offset-2" type="submit">{children}</button>
}
