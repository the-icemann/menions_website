import { useRef } from "react"
import { Link, Outlet, useRouterState } from "@tanstack/react-router"
import { ArrowLeftIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Footer } from "@/components/site/footer"
import { Header } from "@/components/site/header"
import { Intro } from "@/components/site/intro"
import { PageHero } from "@/components/site/page-hero"
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from "@/lib/gsap"

export function RootLayout() {
  const pathname = useRouterState({ select: (s) => s.location.pathname })
  const main = useRef<HTMLElement>(null)
  const wipe = useRef<HTMLDivElement>(null)

  // Page change: a gold wipe sweeps across, the new page fades up, and scroll positions are recalculated.
  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION_OK, () => {
        gsap
          .timeline()
          .fromTo(wipe.current, { scaleX: 1, transformOrigin: "right center" }, { scaleX: 0, duration: 0.6, ease: "power4.inOut" })
          .fromTo(main.current, { autoAlpha: 0.001, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.5, clearProps: "transform" }, 0.15)
      })
      const id = requestAnimationFrame(() => ScrollTrigger.refresh())
      return () => {
        cancelAnimationFrame(id)
        mm.revert()
      }
    },
    { dependencies: [pathname], revertOnUpdate: true }
  )

  return (
    <div className="flex min-h-svh flex-col">
      <a href="#main" className="sr-only z-50 rounded-full bg-silver px-4 py-2 font-semibold text-[oklch(0.2_0.06_268)] focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
        Skip to content
      </a>
      <div ref={wipe} className="pointer-events-none fixed inset-0 z-[60] origin-right scale-x-0 bg-gold" aria-hidden="true" />
      <Intro />
      <Header />
      <main id="main" ref={main} className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

export function NotFound() {
  return (
    <PageHero eyebrow="Error 404 · wrong turn" title="This address isn't on our map." highlight={["map"]} lede="The page you're looking for doesn't exist or has moved.">
      <Button asChild variant="gold" size="lg">
        <Link to="/">
          <ArrowLeftIcon /> Back to the start
        </Link>
      </Button>
    </PageHero>
  )
}
