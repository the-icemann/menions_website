import { useLayoutEffect, useRef, useState } from "react"
import { site } from "@/content/site"
import { gsap } from "@/lib/gsap"
import { LogoMark } from "./logo"

const SEEN = "menions-intro-seen"

/** Should the welcome play? Once per browser session, and never for people who asked for less motion.
 *  index.html makes the same decision before the page paints (the "intro" class on <html>). */
export function introWanted(): boolean {
  return typeof document !== "undefined" && document.documentElement.classList.contains("intro-logo")
}

const DONE = "menions:intro-done"

/** Run `start` once the welcome has finished (at once if there is none). Returns a cleanup. */
export function afterIntro(start: () => void): () => void {
  if (!introWanted()) {
    start()
    return () => {}
  }
  window.addEventListener(DONE, start, { once: true })
  return () => window.removeEventListener(DONE, start)
}

/**
 * The welcome: the logo alone on navy. A gold pen line sweeps across and draws the runner, the
 * name types in letter by letter, then the whole logo flies up into its place in the nav and the
 * page appears. About 2.4 seconds; a click, tap or key skips it.
 */
export function Intro() {
  const [on, setOn] = useState(introWanted)
  const root = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    if (!on || !root.current) return
    const html = document.documentElement
    html.classList.remove("intro") // the pre-paint cover: our own navy takes over from here
    let done = false
    const finish = () => {
      if (done) return
      done = true
      try {
        sessionStorage.setItem(SEEN, "1")
      } catch {
        /* private mode: it plays again next visit, that's fine */
      }
      html.classList.remove("intro-logo")
      setOn(false)
      window.dispatchEvent(new Event(DONE))
    }

    const ctx = gsap.context(() => {
      const logo = root.current!.querySelector<HTMLElement>("[data-intro-logo]")!
      const target = document.querySelector<HTMLElement>("[data-header-logo]")
      const tl = gsap.timeline({ onComplete: finish })

      tl.set(logo, { autoAlpha: 1 })
        // the pen draws the runner from left to right
        .fromTo("[data-intro-mark]", { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: 0.9, ease: "power2.inOut" })
        .fromTo("[data-intro-pen]", { left: "0%", autoAlpha: 1 }, { left: "100%", duration: 0.9, ease: "power2.inOut" }, "<")
        .to("[data-intro-pen]", { autoAlpha: 0, duration: 0.2 })
        // the name types in
        .fromTo("[data-intro-letter]", { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, stagger: 0.04, duration: 0.35, ease: "back.out(2)" }, "-=0.25")
        .fromTo("[data-intro-line]", { scaleX: 0 }, { scaleX: 1, duration: 0.45, ease: "expo.out" }, "-=0.2")
        .to({}, { duration: 0.35 })
        .to("[data-intro-line]", { scaleX: 0, transformOrigin: "right center", duration: 0.25, ease: "power2.in" })

      // Then into the nav: measured when it starts, so it lands wherever the header logo is now.
      tl.add(() => {
        const to = target?.getBoundingClientRect()
        const from = logo.getBoundingClientRect()
        const fly = gsap.timeline()
        if (to && to.width) {
          fly.to(logo, {
            x: to.left + to.width / 2 - (from.left + from.width / 2),
            y: to.top + to.height / 2 - (from.top + from.height / 2),
            scale: to.width / from.width,
            duration: 0.75,
            ease: "power3.inOut",
          })
        }
        fly.to("[data-intro-bg]", { autoAlpha: 0, duration: 0.55, ease: "power1.inOut" }, to && to.width ? 0.25 : 0)
        tl.add(fly, ">")
      })

      const skip = () => tl.progress(1)
      window.addEventListener("pointerdown", skip, { once: true })
      window.addEventListener("keydown", skip, { once: true })
      return () => {
        window.removeEventListener("pointerdown", skip)
        window.removeEventListener("keydown", skip)
      }
    }, root)
    // Never let a stuck animation hide the site.
    const guard = window.setTimeout(finish, 6000)
    return () => {
      window.clearTimeout(guard)
      ctx.revert()
    }
  }, [on])

  if (!on) return null
  const name = site.legalName
  return (
    <div ref={root} className="fixed inset-0 z-[80] grid place-items-center" role="presentation" aria-hidden="true">
      <div data-intro-bg className="absolute inset-0 bg-ink">
        <div className="grain absolute inset-0 text-white opacity-30" />
      </div>
      {/* Sized from the screen width (and height, for phones held sideways), so it fits from a
          320px phone to a wide monitor; the mark and the gap scale with the text (em). */}
      <div
        data-intro-logo
        className="invisible relative flex max-w-[92vw] items-center gap-[0.3em] font-display font-extrabold tracking-tight text-white"
        style={{ transformOrigin: "50% 50%", fontSize: "clamp(1.5rem, min(10vw, 13vh), 4.5rem)" }}
      >
        <span className="relative">
          <span data-intro-mark className="block">
            <LogoMark className="h-[1.15em]" />
          </span>
          <span data-intro-pen className="absolute -top-[0.15em] -bottom-[0.15em] w-[3px] -translate-x-1/2 rounded-full bg-gold shadow-[0_0_18px_4px_var(--gold)]" />
        </span>
        <span className="relative whitespace-nowrap">
          {Array.from(name).map((ch, i) => (
            <span key={i} data-intro-letter className="inline-block">
              {ch === " " ? "\u00a0" : ch}
            </span>
          ))}
          <span data-intro-line className="absolute -bottom-[0.2em] left-0 h-[0.09em] min-h-1 w-full origin-left rounded-full gold-metal bg-gold" />
        </span>
      </div>
    </div>
  )
}
