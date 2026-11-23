import { cn } from "@/lib/utils"

export function Logo({ className, mono = false }: { className?: string; mono?: boolean }) {
  return (
    <span className={cn("inline-flex items-center gap-2 font-display text-xl font-extrabold tracking-tight", className)}>
      <svg viewBox="0 0 64 64" className="size-8 shrink-0" aria-hidden="true">
        <rect width="64" height="64" rx="14" className={mono ? "fill-current opacity-15" : "fill-ink dark:fill-vest"} />
        <path
          d="M14 44V20l10 14 10-14v24"
          fill="none"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={mono ? "stroke-current" : "stroke-vest dark:stroke-ink"}
        />
        <circle cx="46" cy="40" r="6" className={mono ? "fill-current" : "fill-vest dark:fill-ink"} />
      </svg>
      <span>
        Men<span className="text-vest">-</span>Ions
      </span>
    </span>
  )
}
