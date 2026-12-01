import { useRef } from "react"
import { useSuspenseQuery } from "@tanstack/react-query"
import { getRouteApi } from "@tanstack/react-router"
import { CheckIcon } from "lucide-react"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { PageHero } from "@/components/site/page-hero"
import { PlanCard } from "@/components/site/plan-card"
import { PlanFinder } from "@/components/site/plan-finder"
import { SectionHeading } from "@/components/site/section-heading"
import { type Period, PERIOD_LABEL, perDrop, plansQuery } from "@/content/plans"
import { useReveal } from "@/hooks/use-reveal"
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap"
import { cn, ugx } from "@/lib/utils"
import { ClosingCta } from "./home"

const route = getRouteApi("/pricing")

const INCLUDED = [
  "Booking, tracking and receipts on WhatsApp",
  "Customer location by WhatsApp pin",
  "Pickup and delivery photos",
  "4-digit delivery code on every order",
  "Receipts for you, your customer and the rider",
  "Free reschedule after a failed delivery",
]

export function PricingPage() {
  const { data } = useSuspenseQuery(plansQuery)
  const { period = "week" } = route.useSearch()
  const navigate = route.useNavigate()
  const page = useRef<HTMLDivElement>(null)
  const grid = useRef<HTMLDivElement>(null)
  useReveal(page)

  const visible = data.plans.filter((p) => p.period === period)
  const best = [...visible].sort((a, b) => perDrop(a) - perDrop(b))[0]?.key

  // Cards shuffle in whenever the period changes.
  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION_OK, () => {
        gsap.fromTo("[data-plan]", { autoAlpha: 0, y: 30, rotateX: -12, transformPerspective: 800 }, { autoAlpha: 1, y: 0, rotateX: 0, stagger: 0.08, duration: 0.6 })
      })
      return () => mm.revert()
    },
    { scope: grid, dependencies: [period], revertOnUpdate: true }
  )

  const sorted = [...data.plans].sort((a, b) => perDrop(b) - perDrop(a))
  const maxPer = perDrop(sorted[0])

  return (
    <div ref={page}>
      <PageHero
        eyebrow="Pricing"
        title="Simple plans. Every delivery counted."
        highlight={["counted."]}
        lede={`Buy a bundle of deliveries ("drops") for a day, a week or a month. From ${ugx(Math.min(...data.plans.map(perDrop)))} per delivery, paid by Mobile Money.`}
      />

      <section id="plans" className="gutter scroll-mt-24 py-20 sm:py-24">
        <div className="container-site flex flex-col gap-10">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading eyebrow="Plans" title="Choose how long you want to plan ahead." />
            <Tabs value={period} onValueChange={(v) => navigate({ search: { period: v as Period }, replace: true, resetScroll: false })}>
              <TabsList>
                {(Object.keys(PERIOD_LABEL) as Period[]).map((p) => (
                  <TabsTrigger key={p} value={p} className="px-5">
                    {PERIOD_LABEL[p].tab}
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>
          </div>
          <div ref={grid} className={cn("grid gap-6 pt-3", visible.length === 1 ? "mx-auto w-full max-w-md" : "md:grid-cols-3")}>
            {visible.map((p) => (
              <PlanCard key={p.key} plan={p} featured={visible.length > 1 && p.key === best} />
            ))}
          </div>
          <p className="text-sm text-muted-foreground">
            Plans start when we confirm your payment and run {PERIOD_LABEL[period].length.replace(" from approval", "")}. Unused drops expire when the plan ends. Prices in Uganda shillings.
          </p>
        </div>
      </section>

      <section className="gutter bg-muted/50 py-20 sm:py-24">
        <div className="container-site">
          <PlanFinder catalogue={data} />
        </div>
      </section>

      <section className="gutter py-20 sm:py-28">
        <div className="container-site grid gap-12 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="flex flex-col gap-8">
            <SectionHeading eyebrow="Compare" title="What each delivery really costs." lede="Longer plans bring the price per delivery down by up to a third." />
            <ul data-reveal className="flex flex-col gap-3">
              {sorted.map((p) => {
                const width = (perDrop(p) / maxPer) * 100
                return (
                  <li key={p.key} className="grid grid-cols-[7.5rem_1fr] items-center gap-3 sm:grid-cols-[9rem_1fr]">
                    <span className="text-sm font-semibold">{p.name}</span>
                    <span className="relative h-9 overflow-hidden rounded-lg bg-muted">
                      <ComparisonBar width={width} />
                      <span className="tabular absolute inset-y-0 left-3 flex items-center text-sm font-semibold text-[oklch(0.2_0.06_268)]">{ugx(perDrop(p))}</span>
                    </span>
                  </li>
                )
              })}
            </ul>
          </div>
          <div data-reveal className="flex flex-col gap-5 self-start rounded-3xl bg-ink p-7 text-white dark:bg-ink-2 sm:p-8">
            <h3 className="text-2xl font-extrabold">Every plan includes</h3>
            <ul className="flex flex-col gap-3">
              {INCLUDED.map((i) => (
                <li key={i} className="flex gap-3 text-white/85">
                  <CheckIcon className="mt-0.5 size-5 shrink-0 text-silver" /> {i}
                </li>
              ))}
            </ul>
            <p className="border-t border-white/10 pt-4 text-sm text-white/60">Weekly Gold and Monthly plans also get priority riders: your preferred riders see your job offers first.</p>
          </div>
        </div>
      </section>

      <ClosingCta />
    </div>
  )
}

function ComparisonBar({ width }: { width: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add(MOTION_OK, () => {
      gsap.from(ref.current, { scaleX: 0, duration: 1.1, ease: "power3.out", scrollTrigger: { trigger: ref.current, start: "top 90%" } })
    })
    return () => mm.revert()
  })
  return <span ref={ref} className="absolute inset-y-0 left-0 origin-left rounded-lg metal bg-silver" style={{ width: `${width}%` }} />
}
