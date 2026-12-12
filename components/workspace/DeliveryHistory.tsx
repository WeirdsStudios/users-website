import { messageDate } from "@/lib/workspace/dates"
import type { listDeliveryReviews } from "@/lib/workspace/reviews"

const labels: Record<string, string> = { approved: "Aprobado", changes: "Cambios solicitados", resubmitted: "Regresó a revisión" }

export function DeliveryHistory({ reviews }: { reviews: Awaited<ReturnType<typeof listDeliveryReviews>> }) {
  if (!reviews) return <p className="text-xs text-zinc-600">El historial está temporalmente fuera de servicio.</p>
  if (!reviews.length) return null
  return <details className="text-sm">
    <summary className="cursor-pointer py-2 font-semibold">Historial de revisión ({reviews.length})</summary>
    <ol className="space-y-2">{reviews.map((review) => <li key={review.id} className="rounded-lg bg-[#f7faf6] p-2">
      <p className="font-semibold">{labels[review.decision]} · <time dateTime={review.created_at}>{messageDate(review.created_at)}</time></p>
      {review.comment && <p className="whitespace-pre-wrap break-words">{review.comment}</p>}
    </li>)}</ol>
  </details>
}
