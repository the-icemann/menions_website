import { useRef } from "react"
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap"
import { SplitWords } from "./split-words"

type Props = { eyebrow: string; title: string; highlight?: string[]; lede?: React.ReactNode; children?: React.ReactNode }

/** Dark band that opens every inner page; the header sits on top of it. */
export function PageHero({ eyebrow, title, highlight, lede, children }: Props) {
  const root = useRef<HTMLElement>(null)
  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION_OK, () => {
        gsap
          .timeline()
          .from("[data-eyebrow]", { autoAlpha: 0, y: 12, duration: 0.5 })
          .from("[data-word]", { yPercent: 110, duration: 0.9, stagger: 0.05, ease: "power4.out" }, "-=0.2")
          .from("[data-lede]", { autoAlpha: 0, y: 16, duration: 0.6 }, "-=0.5")
          .from("[data-extra]", { autoAlpha: 0, y: 16, duration: 0.6 }, "-=0.4")
        gsap.to("[data-glow]", { xPercent: 12, yPercent: -10, duration: 6, ease: "sine.inOut", yoyo: true, repeat: -1 })
      })
      return () => mm.revert()
    },
    { scope: root }
  )
  return (
    <section ref={root} className="relative overflow-hidden bg-ink text-white">
      <div data-glow className="pointer-events-none absolute -right-40 -top-40 size-[32rem] rounded-full bg-silver/20 blur-3xl" aria-hidden="true" />
      <div className="grain pointer-events-none absolute inset-0 text-white opacity-40" aria-hidden="true" />
      <div className="gutter relative pt-[calc(env(safe-area-inset-top,0px)+8rem)] pb-16 sm:pb-20">
        <div className="container-site flex flex-col gap-5">
          <span data-eyebrow className="font-mono text-xs uppercase tracking-[0.2em] text-silver">
            {eyebrow}
          </span>
          <h1 className="max-w-4xl text-4xl font-extrabold leading-[1.02] sm:text-5xl md:text-6xl">
            <SplitWords text={title} highlight={highlight} />
          </h1>
          {lede && (
            <p data-lede className="max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg">
              {lede}
            </p>
          )}
          {children && <div data-extra>{children}</div>}
        </div>
      </div>
    </section>
  )
}
