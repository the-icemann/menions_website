import type { RefObject } from "react"
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from "@/lib/gsap"

/**
 * Fades and lifts every [data-reveal] element inside `scope` as it scrolls into view.
 * Elements are visible by default; the animation only runs when motion is allowed,
 * so nothing stays hidden if JavaScript or GSAP fails.
 */
export function useReveal(scope: RefObject<HTMLElement | null>, deps: unknown[] = []) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION_OK, () => {
        const items = gsap.utils.toArray<HTMLElement>("[data-reveal]")
        gsap.set(items, { autoAlpha: 0, y: 28 })
        ScrollTrigger.batch(items, {
          start: "top 88%",
          once: true,
          onEnter: (batch) => gsap.to(batch, { autoAlpha: 1, y: 0, stagger: 0.08, duration: 0.8, overwrite: true }),
        })
      })
      return () => mm.revert()
    },
    { scope, dependencies: deps, revertOnUpdate: true }
  )
}
