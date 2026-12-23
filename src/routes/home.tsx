import { useRef } from "react"
import { useSuspenseQuery } from "@tanstack/react-query"
import { Link } from "@tanstack/react-router"
import {
  ArrowRightIcon,
  BanknoteIcon,
  CameraIcon,
  ClockIcon,
  KeyRoundIcon,
  MapPinnedIcon,
  MessageCircleIcon,
  ReceiptTextIcon,
  ShieldCheckIcon,
  SmartphoneIcon,
  SparklesIcon,
} from "lucide-react"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"
import { PhoneDemo } from "@/components/site/phone-demo"
import { PlanCard } from "@/components/site/plan-card"
import { RouteJourney } from "@/components/site/route-journey"
import { SectionHeading } from "@/components/site/section-heading"
import { SplitWords } from "@/components/site/split-words"
import { Ticker } from "@/components/site/ticker"
import { TRIAL, TrialOffer } from "@/components/site/trial-offer"
import { WhatsAppCta } from "@/components/site/whatsapp-cta"
import { faq } from "@/content/faq"
import { perDrop, plansQuery } from "@/content/plans"
import { useReveal } from "@/hooks/use-reveal"
import { afterIntro } from "@/components/site/intro"
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap"
import { cn, ugx } from "@/lib/utils"

// The hero's road: in from the left, winding behind the headline, out past the phone.
const HERO_ROAD = "M-40 610 C 160 560, 220 650, 380 590 S 560 420, 700 470 S 900 600, 1000 420 S 1120 160, 1260 120"

function Hero({ lowest }: { lowest: number }) {
  const root = useRef<HTMLElement>(null)
  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION_OK, () => {
        const intro = gsap
          .timeline({ delay: 0.15, paused: true })
          .from("[data-eyebrow]", { autoAlpha: 0, y: 12, duration: 0.5 })
          .from("[data-word]", { yPercent: 110, duration: 1, stagger: 0.045, ease: "power4.out" }, "-=0.2")
          .from("[data-lede]", { autoAlpha: 0, y: 18, duration: 0.7 }, "-=0.6")
          .from("[data-cta] > *", { autoAlpha: 0, y: 18, stagger: 0.1, duration: 0.6 }, "-=0.5")
          .from("[data-cta-note]", { autoAlpha: 0, y: 10, duration: 0.5 }, "-=0.3")
          .from("[data-fact]", { autoAlpha: 0, y: 14, stagger: 0.08, duration: 0.5 }, "-=0.4")
        gsap.to("[data-glow]", { xPercent: -15, yPercent: 10, duration: 7, ease: "sine.inOut", yoyo: true, repeat: -1 })
        gsap.to("[data-glow-gold]", { xPercent: 18, yPercent: -12, duration: 9, ease: "sine.inOut", yoyo: true, repeat: -1 })

        // The price count and the gold route run with the headline, on the same clock.
        const price = root.current!.querySelector<HTMLElement>("[data-count]")
        if (price) {
          const n = { v: 0 }
          intro.to(n, { v: lowest, duration: 1.6, ease: "power2.out", onUpdate: () => { price.textContent = ugx(n.v) } }, 1.3)
        }
        // A gold route draws itself across the hero, then a rider (the glowing dot) keeps riding it.
        const road = root.current!.querySelector<SVGPathElement>("[data-road]")
        if (road) {
          const len = road.getTotalLength()
          gsap.set(road, { strokeDasharray: len, strokeDashoffset: len })
          intro
            .to(road, { strokeDashoffset: 0, duration: 2.4, ease: "power2.inOut" }, 0.5)
            .fromTo("[data-rider]", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4 }, 2.6)
            .add(() => {
              gsap.to("[data-rider]", {
                motionPath: { path: road, align: road, alignOrigin: [0.5, 0.5] },
                duration: 9, ease: "sine.inOut", repeat: -1, repeatDelay: 0.8,
              })
              gsap.fromTo("[data-rider-halo]", { scale: 0.6, autoAlpha: 0.7, transformOrigin: "50% 50%" }, { scale: 2.4, autoAlpha: 0, duration: 1.6, repeat: -1, ease: "power1.out" })
            }, 2.6)
        }
        // Held until the logo welcome has landed in the nav, so the hero comes alive in view.
        const stopWaiting = afterIntro(() => intro.play())
        // Subtle depth: the phone drifts slower than the page.
        gsap.to("[data-phone]", { yPercent: 12, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true } })
        return stopWaiting
      })
      return () => mm.revert()
    },
    { scope: root }
  )

  const facts = [
    { k: ugx(lowest), v: "lowest price per delivery", count: true },
    { k: "0 apps", v: "it all runs in WhatsApp" },
    { k: "4-digit", v: "code proves every handover" },
  ]

  return (
    <section ref={root} className="relative overflow-hidden bg-ink text-white">
      <div data-glow className="pointer-events-none absolute -left-32 top-10 size-[36rem] rounded-full bg-silver/15 blur-3xl" aria-hidden="true" />
      <div data-glow-gold className="pointer-events-none absolute -right-24 bottom-0 size-[30rem] rounded-full bg-gold/20 blur-3xl" aria-hidden="true" />
      <svg className="pointer-events-none absolute inset-0 size-full opacity-70" viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <path d={HERO_ROAD} fill="none" stroke="white" strokeOpacity="0.06" strokeWidth="26" strokeLinecap="round" />
        <path data-road d={HERO_ROAD} fill="none" className="stroke-gold" strokeOpacity="0.55" strokeWidth="3" strokeLinecap="round" />
        <g data-rider style={{ visibility: "hidden" }}>
          <circle data-rider-halo r="9" className="fill-gold" />
          <circle r="6" className="fill-gold-bright" />
        </g>
      </svg>
      <div className="grain pointer-events-none absolute inset-0 text-white opacity-40" aria-hidden="true" />
      <div className="gutter relative pt-[calc(env(safe-area-inset-top,0px)+7.5rem)] pb-16 sm:pb-24">
        <div className="container-site grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="flex flex-col gap-6">
            <span data-eyebrow className="flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-silver">
              <span className="size-1.5 animate-pulse rounded-full bg-gold" /> Kampala · deliveries on WhatsApp
            </span>
            <h1 className="text-[2.6rem] font-extrabold leading-[0.98] sm:text-6xl lg:text-7xl">
              <SplitWords text="Your shop's delivery rider, one WhatsApp message away." highlight={["one", "WhatsApp", "message"]} />
            </h1>
            <p data-lede className="max-w-xl text-lg leading-relaxed text-white/75">
              Book a boda in a chat. Your customer shares their location with one tap, a rider collects from your door, and you get a receipt the moment it's delivered. We deliver within Kampala and along Entebbe Road to Kajjansi, for now.
            </p>
            <div data-cta className="flex flex-wrap gap-3">
              <WhatsAppCta />
              <Button asChild size="lg" variant="ghost" className="text-white hover:bg-white/10 hover:text-white">
                <Link to="/pricing">
                  See plans <ArrowRightIcon />
                </Link>
              </Button>
            </div>
            <p data-cta-note className="flex items-center gap-2 text-sm text-white/80">
              <SparklesIcon className="size-4 text-gold" />
              New shops get {TRIAL.drops} deliveries free, then {TRIAL.extra} extra on their first weekly plan or longer.
            </p>
            <dl className="mt-4 grid max-w-xl grid-cols-3 gap-3 border-t border-white/10 pt-6">
              {facts.map((f) => (
                <div data-fact key={f.v} className="flex flex-col gap-1">
                  <dt data-count={f.count ? "" : undefined} className="tabular font-display text-lg font-extrabold text-gold sm:text-2xl">{f.k}</dt>
                  <dd className="text-xs leading-snug text-white/60 sm:text-sm">{f.v}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div data-phone>
            <PhoneDemo />
          </div>
        </div>
      </div>
    </section>
  )
}

const OFFER = [
  {
    icon: MessageCircleIcon,
    title: "Book in a chat",
    text: "Tap Book a delivery, pick a recent customer or share their contact card, say what's in the parcel. Done in under a minute.",
  },
  {
    icon: MapPinnedIcon,
    title: "Exact pins, not directions",
    text: "Your customer shares their live WhatsApp location. Riders open it in maps, so nobody spends ten minutes explaining a landmark.",
  },
  {
    icon: ShieldCheckIcon,
    title: "Proof at every step",
    text: "Photos at pickup and drop-off, a secret delivery code, and receipts for you, your customer and the rider.",
  },
]

const WHY = [
  { icon: SmartphoneIcon, title: "Nothing to install", text: "If you can send a WhatsApp, you can use Menions. So can your customers.", span: "md:col-span-2" },
  { icon: BanknoteIcon, title: "We never touch your money", text: "We deliver; you get paid by your customer the way you already do. No cash to chase from riders.", span: "" },
  { icon: KeyRoundIcon, title: "Code-locked handover", text: "A delivery only completes with the customer's 4-digit code. Three wrong tries and it locks.", span: "" },
  { icon: ReceiptTextIcon, title: "Receipts that can't be altered", text: "Every receipt is numbered and sealed into a chain, so no one can quietly change or delete one later.", span: "md:col-span-2" },
  { icon: ClockIcon, title: "Arrival estimates", text: "Customers get a time range when the rider leaves your shop.", span: "" },
  { icon: CameraIcon, title: "Photo records", text: "Pickup and delivery photos are kept with every order.", span: "" },
  { icon: MapPinnedIcon, title: "Drops that don't vanish at midnight", text: "Daily plans run a full 24 hours from purchase.", span: "" },
]

export function HomePage() {
  const { data } = useSuspenseQuery(plansQuery)
  const page = useRef<HTMLDivElement>(null)
  useReveal(page)

  const lowest = Math.min(...data.plans.map(perDrop))
  const preview = ["daily_bronze", "weekly_gold", "monthly_gold"].map((k) => data.plans.find((p) => p.key === k)!)

  return (
    <div ref={page}>
      <Hero lowest={lowest} />
      <Ticker />

      {/* What we do */}
      <section className="gutter py-20 sm:py-28">
        <div className="container-site flex flex-col gap-12">
          <SectionHeading
            eyebrow="What we do"
            title="Deliveries for shops that sell on WhatsApp and Instagram."
            lede="You take the order. We handle the boda, the directions, the proof and the paperwork. You stay at the counter selling."
          />
          <div className="grid gap-5 md:grid-cols-3">
            {OFFER.map((o, i) => (
              <div data-reveal key={o.title} className="group relative flex flex-col gap-4 overflow-hidden rounded-3xl border bg-card p-7">
                <span className="absolute right-6 top-5 font-mono text-5xl font-medium text-muted-foreground/15">0{i + 1}</span>
                <span className="grid size-12 place-items-center rounded-2xl gold-metal bg-gold text-[oklch(0.2_0.06_268)] transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
                  <o.icon className="size-6" />
                </span>
                <h3 className="text-xl font-bold">{o.title}</h3>
                <p className="leading-relaxed text-muted-foreground">{o.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Journey */}
      <section className="gutter bg-muted/50 py-20 sm:py-24">
        <div className="container-site flex flex-col gap-10">
          <SectionHeading eyebrow="How a delivery moves" title="Follow one parcel across town." lede="Scroll to ride along. Every step sends the right message to the right person, automatically." />
          <RouteJourney />
          <Link to="/how-it-works" className="group flex w-fit items-center gap-2 font-semibold">
            The full walkthrough for shops, customers and riders
            <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </section>

      {/* Why */}
      <section className="gutter py-20 sm:py-28">
        <div className="container-site flex flex-col gap-12">
          <SectionHeading eyebrow="Why shops choose us" title="Built for how Kampala actually delivers." />
          <div className="grid gap-4 md:grid-cols-4">
            {WHY.map((w) => (
              <div data-reveal key={w.title} className={cn("flex flex-col gap-3 rounded-3xl border bg-card p-6 transition-colors hover:border-foreground/25", w.span)}>
                <w.icon className="size-6 text-foreground/70" />
                <h3 className="text-lg font-bold">{w.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{w.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing preview */}
      <section className="gutter bg-muted/50 py-20 sm:py-28">
        <div className="container-site flex flex-col gap-12">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading eyebrow="Pricing" title="Pay for deliveries up front. Save as you grow." lede={`Plans from ${ugx(Math.min(...data.plans.filter((p) => p.period === "day").map((p) => p.price)))} a day, paid by MTN or Airtel Mobile Money. The more you send, the less each delivery costs.`} />
            <Button data-reveal asChild variant="outline" size="lg" className="w-fit">
              <Link to="/pricing">
                All {data.plans.length} plans <ArrowRightIcon />
              </Link>
            </Button>
          </div>
          <div className="grid gap-6 pt-3 md:grid-cols-3">
            {preview.map((p) => (
              <div data-reveal key={p.key} className="flex">
                <PlanCard plan={p} featured={p.key === "weekly_gold"} className="w-full" />
              </div>
            ))}
          </div>
          <TrialOffer />
        </div>
      </section>

      {/* Jobs teaser */}
      <section className="gutter pt-20 sm:pt-28">
        <div data-reveal className="container-site flex flex-col items-start justify-between gap-6 rounded-3xl border bg-card p-7 sm:p-10 md:flex-row md:items-center">
          <div className="flex max-w-2xl flex-col gap-2">
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">Jobs</span>
            <h2 className="text-2xl font-extrabold sm:text-3xl">Ride with Menions.</h2>
            <p className="text-muted-foreground">Apply on WhatsApp, share an electric bike on a fixed day or evening roster, and get delivery jobs straight to your phone.</p>
          </div>
          <Button asChild size="lg" variant="outline" className="shrink-0">
            <Link to="/jobs">
              See rider jobs <ArrowRightIcon />
            </Link>
          </Button>
        </div>
      </section>

      {/* FAQ */}
      <section className="gutter py-20 sm:py-28">
        <div className="container-site grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading eyebrow="Questions" title="Things shops ask us first." />
          <Accordion data-reveal type="single" collapsible className="rounded-3xl border bg-card px-6">
            {faq.map((f, i) => (
              <AccordionItem key={f.q} value={`q${i}`}>
                <AccordionTrigger>{f.q}</AccordionTrigger>
                <AccordionContent>{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <ClosingCta />
    </div>
  )
}

export function ClosingCta() {
  const root = useRef<HTMLElement>(null)
  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION_OK, () => {
        gsap.fromTo("[data-stripe]", { backgroundPositionX: "0px" }, { backgroundPositionX: "280px", ease: "none", scrollTrigger: { trigger: root.current, scrub: true } })
      })
      return () => mm.revert()
    },
    { scope: root }
  )
  return (
    <section ref={root} className="gutter pb-20 sm:pb-28">
      <div data-reveal className="container-site relative overflow-hidden rounded-[2rem] metal bg-silver text-[oklch(0.2_0.06_268)]">
        <div data-stripe className="hazard absolute inset-x-0 top-0 h-3" aria-hidden="true" />
        <div className="flex flex-col items-start justify-between gap-8 p-8 pt-12 sm:p-12 sm:pt-16 md:flex-row md:items-end">
          <div className="flex max-w-xl flex-col gap-3">
            <h2 className="text-4xl font-extrabold leading-[1.02] sm:text-5xl">Your next order could be on a boda in minutes.</h2>
            <p className="text-lg opacity-80">Say hi on WhatsApp. The assistant registers your shop, and your first {TRIAL.drops} deliveries are on us.</p>
          </div>
          <WhatsAppCta variant="default" className="bg-[oklch(0.2_0.06_268)] text-white hover:bg-[oklch(0.26_0.07_268)]">
            Register my shop
          </WhatsAppCta>
        </div>
      </div>
    </section>
  )
}
