import { useRef } from "react"
import { useSuspenseQuery } from "@tanstack/react-query"
import { getRouteApi } from "@tanstack/react-router"
import { BellRingIcon, CheckIcon, GiftIcon, RefreshCwIcon, SparklesIcon } from "lucide-react"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { PageHero } from "@/components/site/page-hero"
import { PlanCard } from "@/components/site/plan-card"
import { PlanFinder } from "@/components/site/plan-finder"
import { SectionHeading } from "@/components/site/section-heading"
import { WhatsAppCta } from "@/components/site/whatsapp-cta"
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
  "A review of every failed delivery, with the drop given back when we approve it",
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
        lede={`Buy deliveries ("drops") for a day, a week or a month, or a bundle that never expires. From ${ugx(Math.min(...data.plans.map(perDrop)))} per delivery, paid by MTN or Airtel Mobile Money.`}
      />

      <section id="plans" className="gutter scroll-mt-24 py-20 sm:py-24">
        <div className="container-site flex flex-col gap-10">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading eyebrow="Plans" title="Choose how long you want to plan ahead." />
            <Tabs className="w-full md:w-auto" value={period} onValueChange={(v) => navigate({ search: { period: v as Period }, replace: true, resetScroll: false })}>
              <TabsList className="w-full md:w-fit">
                {(Object.keys(PERIOD_LABEL) as Period[]).map((p) => (
                  <TabsTrigger key={p} value={p} className="min-w-0 px-2 text-[13px] min-[400px]:px-4 min-[400px]:text-sm sm:px-5">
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
          <div data-reveal className="flex flex-col items-start justify-between gap-5 rounded-3xl border border-gold/40 bg-gold-soft p-6 sm:flex-row sm:items-center sm:p-7">
            <div className="flex items-start gap-4">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl gold-metal bg-gold text-[oklch(0.2_0.06_268)]">
                <SparklesIcon className="size-5" />
              </span>
              <div className="flex flex-col gap-1">
                <h3 className="text-xl font-bold">New shop? Try 5 deliveries free.</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Use them within 5 days of approval. Nothing to pay, once per shop. Tap Try free when the assistant shows you the plans.
                </p>
              </div>
            </div>
            <WhatsAppCta size="default" className="shrink-0" message="Hi Menions, I'd like to try the free trial for my shop.">
              Start the free trial
            </WhatsAppCta>
          </div>
          <p className="text-sm text-muted-foreground">
            {period === "none"
              ? "The bundle starts when we confirm your payment and never expires: its drops last until you have used them all."
              : `Plans start when we confirm your payment and run ${PERIOD_LABEL[period].length.replace(" from approval", "")}. Unused drops expire when the plan ends.`}{" "}
            A new shop's first plan starts once we have reviewed the shop. Drops cover pickups and deliveries within Kampala's five divisions and along Entebbe Road as far as Kajjansi. Prices in Uganda shillings.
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
            <SectionHeading eyebrow="Compare" title="What each delivery really costs." lede="Longer plans bring the price per delivery down, by up to half with the bundle." />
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
                  <CheckIcon className="mt-0.5 size-5 shrink-0 text-gold" /> {i}
                </li>
              ))}
            </ul>
            <p className="border-t border-white/10 pt-4 text-sm text-white/60">Weekly Gold, every Monthly plan and the No-Expiry Bundle also get priority riders: your preferred riders see your job offers first.</p>
          </div>
        </div>
      </section>

      <section className="gutter bg-muted/50 py-20 sm:py-24">
        <div className="container-site flex flex-col gap-10">
          <SectionHeading eyebrow="Renewing" title="Renew early without losing a thing." lede="Your plan, your drops and your reminders, all on WhatsApp." />
          <div className="grid gap-5 md:grid-cols-3">
            {RENEWING.map((r) => (
              <div data-reveal key={r.title} className="flex flex-col gap-3 rounded-3xl border bg-card p-6 sm:p-7">
                <span className="grid size-11 place-items-center rounded-xl bg-silver text-[oklch(0.2_0.06_268)]">
                  <r.icon className="size-5" />
                </span>
                <h3 className="text-xl font-bold">{r.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{r.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ClosingCta />
    </div>
  )
}

const RENEWING = [
  {
    icon: RefreshCwIcon,
    title: "Pay early, start later",
    text: "Paying again for the same plan before it ends doesn't cut it short: the new plan waits and starts when the current one ends or its drops run out. Switching to a different plan starts it at once, after we warn you that the old plan's unused drops expire.",
  },
  {
    icon: GiftIcon,
    title: "Thank-you drops on Monthly",
    text: "Renew a Monthly plan as a Monthly plan (any tier, early or within 3 days of it ending) and we give back part of last month's unused drops: 10 unused gives 4 back, 30 gives 12, up to 25. Use them on the Tuesday, Thursday and Friday of the new month's first week, before your paid drops.",
  },
  {
    icon: BellRingIcon,
    title: "Reminders before you run out",
    text: "WhatsApp tells you once per plan when drops are running low or the plan is about to end, with a Renew now button. Pay by MTN or Airtel Mobile Money with the reference the assistant gives you; every plan payment gets a receipt with its URA e-receipt number.",
  },
]

function ComparisonBar({ width }: { width: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add(MOTION_OK, () => {
      gsap.from(ref.current, { scaleX: 0, duration: 1.1, ease: "power3.out", scrollTrigger: { trigger: ref.current, start: "top 90%" } })
    })
    return () => mm.revert()
  })
  return <span ref={ref} className="absolute inset-y-0 left-0 origin-left rounded-lg gold-metal bg-gold" style={{ width: `${width}%` }} />
}
