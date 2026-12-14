import { site } from "@/content/site"
import { cn } from "@/lib/utils"

/** The runner mark, drawn in the current text color through a CSS mask so it works on light and dark backgrounds. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn("inline-block aspect-[354/218] shrink-0 bg-current", className)}
      style={{
        maskImage: "url(/brand/menions-mark.png)",
        WebkitMaskImage: "url(/brand/menions-mark.png)",
        maskSize: "contain",
        WebkitMaskSize: "contain",
        maskRepeat: "no-repeat",
        WebkitMaskRepeat: "no-repeat",
        maskPosition: "center",
        WebkitMaskPosition: "center",
      }}
    />
  )
}

/** The mark and name. The header passes the registered name, so it shows at the top of every page. */
export function Logo({ className, name = site.name }: { className?: string; name?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2 font-display text-xl font-extrabold tracking-tight", className)}>
      <LogoMark className="h-7" />
      <span className="whitespace-nowrap">{name}</span>
    </span>
  )
}
