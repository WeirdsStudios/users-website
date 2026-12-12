"use client"
import { useActionState, type ReactNode } from "react"
import type { InboxAction } from "./actions"

export function MailForm({ action, label, children }: { action: (state: InboxAction, form: FormData) => Promise<InboxAction>; label: string; children: ReactNode }) {
  const [state, submit, pending] = useActionState(action, {})
  return <form className="grid gap-3" action={submit}>
    {children}
    {state.message && <p role={state.error ? "alert" : "status"} className={state.error ? "text-sm text-red-800" : "text-sm text-green-800"}>{state.message}</p>}
    <button className="workspace-action" disabled={pending}>{pending ? "Procesando…" : label}</button>
  </form>
}
