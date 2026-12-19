import { cn } from "@/lib/utils"

type Props = { eyebrow?: string; title: React.ReactNode; lede?: React.ReactNode; align?: "left" | "center"; className?: string; invert?: boolean }

export function SectionHeading({ eyebrow, title, lede, align = "left", className, invert }: Props) {
  return (
    <div className={cn("flex max-w-2xl flex-col gap-3", align === "center" && "mx-auto items-center text-center", className)}>
      {eyebrow && (
        <span data-reveal className={cn("font-mono text-xs uppercase tracking-[0.18em]", invert ? "text-silver" : "text-muted-foreground")}>
          {eyebrow}
        </span>
      )}
      <h2 data-reveal className="text-3xl font-extrabold leading-[1.05] sm:text-4xl md:text-5xl">
        {title}
      </h2>
      <span data-bar className={cn("h-1 w-16 origin-left rounded-full gold-metal bg-gold", align === "center" && "origin-center")} aria-hidden="true" />
      {lede && (
        <p data-reveal className={cn("text-base leading-relaxed sm:text-lg", invert ? "text-white/75" : "text-muted-foreground")}>
          {lede}
        </p>
      )}
    </div>
  )
}
