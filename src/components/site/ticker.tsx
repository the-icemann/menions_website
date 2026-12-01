import { useRef } from "react"
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap"

const ITEMS = ["Fashion & fabrics", "Cosmetics", "Phones & accessories", "Cakes & pastries", "Shoes", "Books & stationery", "Gifts & flowers", "Groceries", "Electronics", "Baby products", "Home décor"]

/** Endless strip of the kinds of shops we deliver for. Slows down while hovered. */
export function Ticker() {
  const root = useRef<HTMLDivElement>(null)
  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION_OK, () => {
        const track = root.current!.querySelector<HTMLElement>("[data-track]")!
        const tween = gsap.to(track, { xPercent: -50, duration: 38, ease: "none", repeat: -1 })
        const slow = () => gsap.to(tween, { timeScale: 0.2, duration: 0.6 })
        const fast = () => gsap.to(tween, { timeScale: 1, duration: 0.6 })
        root.current!.addEventListener("mouseenter", slow)
        root.current!.addEventListener("mouseleave", fast)
        return () => {
          root.current?.removeEventListener("mouseenter", slow)
          root.current?.removeEventListener("mouseleave", fast)
        }
      })
      return () => mm.revert()
    },
    { scope: root }
  )
  const row = ITEMS.map((t) => (
    <span key={t} className="flex shrink-0 items-center gap-6 px-3 font-display text-xl font-bold sm:text-2xl">
      {t}
      <span className="size-2.5 rotate-45 bg-steel" aria-hidden="true" />
    </span>
  ))
  return (
    <div ref={root} className="overflow-hidden border-y bg-card py-5" aria-label="Shops we deliver for">
      <div data-track className="flex w-max">
        {row}
        <span aria-hidden="true" className="flex">
          {row}
        </span>
      </div>
    </div>
  )
}
