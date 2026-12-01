import { useRef, useState } from "react"
import { BikeIcon, CheckCircle2Icon, MapPinIcon, PackageIcon, StoreIcon } from "lucide-react"
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from "@/lib/gsap"
import { cn } from "@/lib/utils"

const STAGES = [
  {
    code: "BOOKED",
    title: "Booked in a chat",
    text: "The shop picks a customer from recent contacts and describes the parcel. One drop is taken from their plan and a booking receipt arrives.",
    icon: StoreIcon,
  },
  {
    code: "READY",
    title: "Customer drops a pin",
    text: "The customer gets a WhatsApp message and taps Send location. Now we know exactly where to go, no long phone calls about landmarks.",
    icon: MapPinIcon,
  },
  {
    code: "PICKED_UP",
    title: "Rider collects",
    text: "Riders on shift get the job; the first to tap Accept takes it. A photo at pickup, then the customer gets the rider's name, an arrival estimate and a 4-digit code.",
    icon: PackageIcon,
  },
  {
    code: "DELIVERED",
    title: "Proof at the door",
    text: "The customer gives the code only once the parcel is in their hands. A photo, the right code, and three receipts go out: shop, customer, rider.",
    icon: CheckCircle2Icon,
  },
]

// Hand-drawn route across an abstract city grid.
const ROUTE = "M70 318 C 140 318, 150 250, 210 246 S 300 270, 318 206 S 360 120, 430 128 S 520 96, 534 64"

export function RouteJourney() {
  const root = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  const [still, setStill] = useState(false)
  const activeRef = useRef(0)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(
        // "tall" is only there so the setup re-runs when the window crosses that height.
        { motion: MOTION_OK, desktop: "(min-width: 1024px)", tall: "(min-height: 800px)" },
        (ctx) => {
          const { motion, desktop: wide } = ctx.conditions as { motion: boolean; desktop: boolean }
          // Pin only when the whole block fits under the header; otherwise it scrolls normally.
          const desktop = wide && root.current!.offsetHeight <= window.innerHeight - 72 - 16
          const path = root.current!.querySelector<SVGPathElement>("[data-route]")!
          const len = path.getTotalLength()
          if (!motion) {
            setStill(true)
            gsap.set(path, { strokeDasharray: "none" })
            gsap.set("[data-boda]", { motionPath: { path, align: path, alignOrigin: [0.5, 0.5], autoRotate: false, end: 1 } })
            return
          }
          gsap.set(path, { strokeDasharray: len, strokeDashoffset: len })
          const tl = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: root.current,
              start: desktop ? "top top+=72" : "top 75%",
              end: desktop ? "+=1600" : "bottom 40%",
              pin: desktop,
              // The parent is a flex column, where GSAP turns pin spacing off by default and the
              // next section would slide under the pinned map. Always reserve the space.
              pinSpacing: true,
              anticipatePin: 1,
              scrub: 0.6,
              onUpdate: (self) => {
                const idx = Math.min(STAGES.length - 1, Math.floor(self.progress * STAGES.length * 0.999))
                if (idx !== activeRef.current) {
                  activeRef.current = idx
                  setActive(idx)
                }
              },
            },
          })
          tl.to(path, { strokeDashoffset: 0, duration: 1 }, 0)
            .to("[data-boda]", { motionPath: { path, align: path, alignOrigin: [0.5, 0.5] }, duration: 1 }, 0)
            .fromTo("[data-drop]", { scale: 0.3, autoAlpha: 0, transformOrigin: "50% 100%" }, { scale: 1, autoAlpha: 1, duration: 0.12, ease: "back.out(3)" }, 0.22)
            .fromTo("[data-done]", { scale: 0, autoAlpha: 0, transformOrigin: "50% 50%" }, { scale: 1, autoAlpha: 1, duration: 0.1, ease: "back.out(3)" }, 0.9)
          ScrollTrigger.refresh()
        }
      )
      return () => mm.revert()
    },
    { scope: root }
  )

  return (
    <div ref={root} className="grid items-center gap-8 lg:min-h-[min(calc(100svh-6rem),46rem)] lg:grid-cols-[1.25fr_1fr] lg:gap-14">
      <div className="relative overflow-hidden rounded-3xl border bg-card p-3 shadow-sm sm:p-5">
        <svg viewBox="0 0 600 380" className="h-auto w-full" role="img" aria-label="A delivery route from the shop to the customer across Kampala">
          {/* city blocks */}
          <g className="text-road" opacity="0.35">
            {Array.from({ length: 7 }).map((_, i) => (
              <line key={`h${i}`} x1="0" x2="600" y1={30 + i * 54} y2={30 + i * 54} stroke="currentColor" strokeWidth={i % 3 === 0 ? 7 : 3} strokeLinecap="round" />
            ))}
            {Array.from({ length: 10 }).map((_, i) => (
              <line key={`v${i}`} y1="0" y2="380" x1={20 + i * 64} x2={20 + i * 64} stroke="currentColor" strokeWidth={i % 4 === 1 ? 7 : 3} />
            ))}
          </g>
          <ellipse cx="470" cy="300" rx="90" ry="46" className="fill-wa/15" />
          <text x="470" y="304" textAnchor="middle" className="fill-muted-foreground font-mono text-[11px]">
            green belt
          </text>
          {/* route */}
          <path d={ROUTE} fill="none" className="stroke-foreground/12" strokeWidth="14" strokeLinecap="round" />
          <path data-route d={ROUTE} fill="none" className="stroke-steel" strokeWidth="8" strokeLinecap="round" />
          {/* shop */}
          <g transform="translate(70 318)">
            <circle r="20" className="fill-ink dark:fill-card stroke-silver" strokeWidth="3" />
            <path d="M-9 -2h18v10h-18z M-11 -2l3-8h16l3 8" fill="none" strokeWidth="2.4" strokeLinejoin="round" className="stroke-silver" />
          </g>
          <text x="70" y="358" textAnchor="middle" className="fill-foreground text-[13px] font-semibold">
            Shop
          </text>
          {/* customer pin */}
          <g data-drop transform="translate(534 64)">
            <path d="M0 0 C -14 -16, -18 -24, -18 -32 a18 18 0 1 1 36 0 c0 8 -4 16 -18 32z" className="fill-destructive" />
            <circle cy="-32" r="7" className="fill-white" />
          </g>
          <text x="534" y="104" textAnchor="middle" className="fill-foreground text-[13px] font-semibold">
            Customer
          </text>
          {/* delivered tick */}
          <g data-done transform="translate(572 30)">
            <circle r="15" className="fill-wa" />
            <path d="M-6 0l4 4 8-8" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          </g>
          {/* boda */}
          <g data-boda>
            <circle r="17" className="metal fill-silver stroke-ink dark:stroke-transparent" strokeWidth="2" />
            <g transform="translate(-9 -9) scale(0.75)" className="text-[oklch(0.2_0.06_268)]">
              <circle cx="5" cy="17" r="3.5" fill="none" stroke="currentColor" strokeWidth="2.6" />
              <circle cx="19" cy="17" r="3.5" fill="none" stroke="currentColor" strokeWidth="2.6" />
              <path d="M5 17l4-7h6l4 7M12 10l-1-4h3" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
            </g>
          </g>
        </svg>
        <div className="mt-3 flex items-center justify-between gap-3 px-2 font-mono text-[11px] text-muted-foreground sm:text-xs">
          <span className="flex items-center gap-2">
            <BikeIcon className="size-4" /> MNI-0142
          </span>
          <span className="rounded-full bg-silver px-2.5 py-1 font-medium text-[oklch(0.2_0.06_268)]" aria-live="polite">
            {still ? "DELIVERED" : STAGES[active].code}
          </span>
        </div>
      </div>

      <ol className="flex flex-col gap-3">
        {STAGES.map((s, i) => {
          const Icon = s.icon
          const on = still || i === active
          const done = !still && i < active
          return (
            <li
              key={s.code}
              className={cn(
                "flex gap-4 rounded-2xl border p-4 transition-all duration-500 sm:p-5",
                on ? "border-foreground/25 bg-card shadow-md" : "border-transparent opacity-60 lg:opacity-45",
                done && "opacity-80 lg:opacity-70"
              )}
            >
              <span className={cn("grid size-11 shrink-0 place-items-center rounded-xl transition-colors duration-500", on ? "bg-silver text-[oklch(0.2_0.06_268)]" : "bg-muted text-muted-foreground")}>
                <Icon className="size-5" />
              </span>
              <span className="flex min-w-0 flex-col gap-1">
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                  Step {i + 1} · {s.code.replace("_", " ")}
                </span>
                <span className="font-display text-lg font-bold">{s.title}</span>
                <span className="text-sm leading-relaxed text-muted-foreground">{s.text}</span>
              </span>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
