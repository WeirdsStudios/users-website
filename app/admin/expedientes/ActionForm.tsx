"use client"

import { useActionState, type ReactNode } from "react"
import type { ActionState } from "./actions"

export function ActionForm({
  run, label, children,
}: { run: (state: ActionState, form: FormData) => Promise<ActionState>; label: string; children: ReactNode }) {
  const [state, action, pending] = useActionState(run, {})
  return (
    <form action={action} className="mt-4 grid gap-3">
      {children}
      {state.error && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-800">{state.error}</p>}
      {state.notice && <p role="status" className="rounded-lg bg-lime-50 p-3 text-sm text-lime-900">{state.notice}</p>}
      {state.code && (
        <label className="grid gap-1 text-xs font-semibold text-zinc-700">Código privado de confirmación
          <input readOnly value={state.code} onFocus={(event) => event.currentTarget.select()} className="rounded-lg border border-zinc-300 bg-zinc-50 px-3 py-2 font-mono text-base tracking-widest" />
        </label>
      )}
      {state.link && (
        <label className="grid gap-1 text-xs font-semibold text-zinc-700">Enlace individual
          <input readOnly value={state.link} onFocus={(event) => event.currentTarget.select()} className="rounded-lg border border-zinc-300 bg-zinc-50 px-3 py-2 text-sm font-normal" />
        </label>
      )}
      <button type="submit" disabled={pending} className="rounded-xl bg-zinc-950 px-4 py-2.5 text-sm font-semibold text-white hover:bg-zinc-800 disabled:opacity-50">
        {pending ? "Procesando…" : label}
      </button>
    </form>
  )
}
