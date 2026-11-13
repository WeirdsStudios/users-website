"use client"

import { useActionState } from "react"
import { finishPasswordRecovery, type NewPasswordState } from "./actions"

const initialState: NewPasswordState = {}

export default function NewPasswordForm() {
  const [state, action, pending] = useActionState(finishPasswordRecovery, initialState)
  return (
    <form action={action} className="mt-8 space-y-5">
      <label className="block text-sm font-medium">
        Nueva contraseña
        <input
          className="mt-2 w-full rounded-lg border border-zinc-300 px-4 py-3"
          minLength={12}
          name="password"
          type="password"
          autoComplete="new-password"
          required
        />
      </label>
      <label className="block text-sm font-medium">
        Confirma la contraseña
        <input
          className="mt-2 w-full rounded-lg border border-zinc-300 px-4 py-3"
          minLength={12}
          name="confirmation"
          type="password"
          autoComplete="new-password"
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
        {pending ? "Guardando…" : "Guardar contraseña"}
      </button>
    </form>
  )
}
