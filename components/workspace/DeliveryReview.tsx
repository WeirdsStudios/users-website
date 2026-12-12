"use client"

import { useActionState } from "react"
import { reviewDelivery } from "@/app/cuenta/[slug]/review-actions"

export function DeliveryReview({ slug, delivery }: { slug: string; delivery: string }) {
  const [state, submit, pending] = useActionState(reviewDelivery.bind(null, slug, delivery), {})
  return <form action={submit} className="grid gap-2">
    <label className="grid gap-1 text-xs font-semibold">Comentario
      <textarea name="comment" maxLength={4000} className="min-h-16 rounded-lg border border-[#d7dfd5] bg-white p-2 text-sm" />
    </label>
    <div className="flex flex-wrap gap-2">
      <button name="decision" value="approved" className="workspace-action" disabled={pending}>Aprobar</button>
      <button name="decision" value="changes" className="workspace-secondary" disabled={pending}>Solicitar cambios</button>
    </div>
    {state.message && <p role={state.error ? "alert" : "status"} className="text-sm">{state.message}</p>}
  </form>
}
