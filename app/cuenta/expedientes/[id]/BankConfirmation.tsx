"use client"

import { useActionState } from "react"
import { confirmBankInstructions } from "../actions"

export default function BankConfirmation({ id }: { id: string }) {
  const [state, action, pending] = useActionState(confirmBankInstructions.bind(null, id), {})
  return (
    <form action={action} className="mt-4 space-y-3">
      <label className="block text-sm font-medium text-zinc-100">
        Código de confirmación
        <input className="mt-2 block w-full max-w-xs rounded-lg border border-zinc-600 bg-zinc-950 px-3 py-2.5 font-mono"
          type="text" name="code" autoComplete="off" autoCapitalize="characters" spellCheck={false} required minLength={16} maxLength={24} />
      </label>
      {state.message && <p className="text-sm text-red-300" role="alert">{state.message}</p>}
      <button className="rounded-lg bg-[#4cfc0f] px-4 py-2.5 text-sm font-bold text-black disabled:opacity-50" type="submit" disabled={pending}>
        {pending ? "Verificando…" : "Confirmar instrucciones"}
      </button>
    </form>
  )
}
