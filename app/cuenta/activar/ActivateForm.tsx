"use client"

import { useActionState } from "react"
import { acceptInvitation } from "./actions"

export default function ActivateForm({ token, type, destination }: {
  token: string
  type: string
  destination: "business" | "dossier"
}) {
  const [state, action, pending] = useActionState(acceptInvitation.bind(null, destination), {})
  return (
    <form action={action} className="mt-6 space-y-4">
      <input type="hidden" name="token" value={token} />
      <input type="hidden" name="type" value={type} />
      {state.message && <p className="text-sm text-red-300" role="alert">{state.message}</p>}
      <button type="submit" disabled={pending} className="rounded-lg bg-[#4cfc0f] px-4 py-3 text-sm font-bold text-black disabled:opacity-50">
        {pending ? "Validando…" : "Continuar a mi cuenta"}
      </button>
    </form>
  )
}
