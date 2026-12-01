import { useMemo, useRef, useState } from "react"
import { Link } from "@tanstack/react-router"
import { ArrowRightIcon, SparklesIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import { type PlanCatalogue, periodDays, perDrop, volumeBand } from "@/content/plans"
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap"
import { ugx } from "@/lib/utils"
import { AnimatedNumber } from "./animated-number"

/** Pick deliveries per day; see the plan our WhatsApp onboarding would recommend, and what it covers. */
export function PlanFinder({ catalogue }: { catalogue: PlanCatalogue }) {
  const [perDay, setPerDay] = useState(3)
  const root = useRef<HTMLDivElement>(null)
  const band = volumeBand(perDay)
  const plan = useMemo(() => catalogue.plans.find((p) => p.key === catalogue.recommended[band])!, [catalogue, band])
  const days = periodDays(plan.period)
  const need = perDay * days
  const covers = Math.min(100, Math.round((plan.drops / need) * 100))
  const coversDays = plan.drops / perDay

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION_OK, () => {
        gsap.fromTo("[data-rec]", { autoAlpha: 0, y: 10, filter: "blur(4px)" }, { autoAlpha: 1, y: 0, filter: "blur(0px)", duration: 0.45, clearProps: "filter" })
      })
      return () => mm.revert()
    },
    { scope: root, dependencies: [plan.key] }
  )
  useGSAP(
    () => {
      gsap.to("[data-meter]", { scaleX: covers / 100, duration: 0.7, ease: "power3.out" })
    },
    { scope: root, dependencies: [covers] }
  )

  return (
    <div ref={root} className="grid gap-8 rounded-3xl border bg-card p-6 shadow-sm sm:p-8 lg:grid-cols-2 lg:gap-12">
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-2">
          <span className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
            <SparklesIcon className="size-4 text-steel" /> Plan finder
          </span>
          <h3 className="text-2xl font-extrabold sm:text-3xl">How many deliveries a day?</h3>
          <p className="text-muted-foreground">Slide to your usual day. We suggest the same plan our WhatsApp assistant would.</p>
        </div>
        <div className="flex items-end gap-3">
          <AnimatedNumber value={perDay} className="tabular font-display text-7xl font-extrabold leading-none" duration={0.35} />
          <span className="pb-2 text-muted-foreground">deliveries a day</span>
        </div>
        <Slider value={[perDay]} min={1} max={10} step={1} onValueChange={([v]) => setPerDay(v)} aria-label="Deliveries per day" />
        <div className="flex justify-between font-mono text-xs text-muted-foreground">
          <span>1</span>
          <span>5</span>
          <span>10+</span>
        </div>
      </div>

      <div className="flex flex-col gap-5 rounded-2xl bg-muted p-5 sm:p-6">
        <div data-rec className="flex flex-col gap-1">
          <span className="text-sm text-muted-foreground">We recommend</span>
          <span className="font-display text-3xl font-extrabold">{plan.name}</span>
          <span className="tabular text-muted-foreground">
            {ugx(plan.price)} for {plan.drops} deliveries · {ugx(perDrop(plan))} each
          </span>
        </div>
        <div className="flex flex-col gap-2">
          <div className="flex justify-between text-sm">
            <span>Covers your {plan.period === "day" ? "day" : plan.period === "week" ? "week" : "month"}</span>
            <span className="tabular font-semibold">{covers}%</span>
          </div>
          <div className="h-3 overflow-hidden rounded-full bg-background">
            <div data-meter className="h-full origin-left scale-x-0 rounded-full bg-steel" />
          </div>
          <p className="text-sm text-muted-foreground">
            At {perDay} a day, {plan.drops} deliveries last about <span className="tabular font-semibold text-foreground">{coversDays < 1 ? "less than a day" : `${Math.floor(coversDays)} day${Math.floor(coversDays) === 1 ? "" : "s"}`}</span>
            {covers < 100 ? ". Top up with another plan when you run out." : "."}
          </p>
        </div>
        <Button asChild variant="default" className="mt-auto w-fit">
          <Link to="/pricing" search={{ period: plan.period }} hash="plans">
            See {plan.period === "day" ? "daily" : plan.period === "week" ? "weekly" : "monthly"} plans <ArrowRightIcon />
          </Link>
        </Button>
      </div>
    </div>
  )
}
