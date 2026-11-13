"use client"

import { useActionState } from "react"
import { requestPasswordReset, type RecoveryActionState } from "../actions"

const initialState: RecoveryActionState = {}

export default function RecoverForm() {
  const [state, action, pending] = useActionState(requestPasswordReset, initialState)

  if (state.sent) {
    return (
      <p className="mt-8 rounded-lg bg-zinc-800 px-4 py-3 text-sm text-zinc-200" role="status">
        {state.message}
      </p>
    )
  }

  return (
    <form action={action} className="mt-8 space-y-5">
      <label className="block text-sm font-medium">
        Correo
        <input
          className="mt-2 w-full rounded-lg border border-zinc-300 px-4 py-3"
          name="email"
          type="email"
          autoComplete="email"
          required
        />
      </label>
      {state.message ? (
        <p className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-800" role="alert">
          {state.message}
        </p>
      ) : null}
      <button
        className="w-full rounded-lg bg-black px-4 py-3 font-semibold text-white disabled:opacity-50"
        disabled={pending}
        type="submit"
      >
        {pending ? "Enviando…" : "Enviarme el enlace"}
      </button>
    </form>
  )
}
