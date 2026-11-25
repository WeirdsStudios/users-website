/**
 * Alcance de un caso (C8b): qué hicimos, como una línea de etiquetas
 * pequeñas separadas por «·». Sale de `scope` en lib/projects.
 */
export default function AlcanceCaso({ scope, className = "" }: { scope: string[]; className?: string }) {
  if (!scope.length) return null
  return (
    <ul
      aria-label="Qué hicimos"
      className={`flex flex-wrap items-center gap-x-1.5 gap-y-0.5 font-mono text-[10px] uppercase tracking-[0.1em] text-[#9A9A9A] ${className}`}
    >
      {scope.map((tag, i) => (
        <li key={tag} className="inline-flex items-center gap-x-1.5">
          {i > 0 && (
            <span aria-hidden="true" className="text-[#4cfc0f]">
              ·
            </span>
          )}
          {tag}
        </li>
      ))}
    </ul>
  )
}
