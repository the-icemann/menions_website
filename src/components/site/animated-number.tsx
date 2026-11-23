import { useEffect, useRef } from "react"
import { gsap } from "@/lib/gsap"

type Props = { value: number; format?: (n: number) => string; duration?: number; className?: string }

/** Counts smoothly from the previous value to the new one. */
export function AnimatedNumber({ value, format = (n) => Math.round(n).toLocaleString("en-UG"), duration = 0.8, className }: Props) {
  const ref = useRef<HTMLSpanElement>(null)
  const current = useRef({ n: value })

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      current.current.n = value
      el.textContent = format(value)
      return
    }
    const tween = gsap.to(current.current, {
      n: value,
      duration,
      ease: "power2.out",
      onUpdate: () => {
        el.textContent = format(current.current.n)
      },
    })
    return () => {
      tween.kill()
    }
  }, [value, format, duration])

  return (
    <span ref={ref} className={className}>
      {format(value)}
    </span>
  )
}
