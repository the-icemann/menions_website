import { useRef } from "react"
import { CheckCheckIcon, MapPinIcon, ReceiptTextIcon, UserRoundIcon } from "lucide-react"
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap"
import { cn } from "@/lib/utils"
import { LogoMark } from "./logo"

type Msg =
  | { side: "in" | "out"; kind: "text"; text: string; time: string }
  | { side: "in"; kind: "buttons"; text: string; buttons: string[]; time: string }
  | { side: "out"; kind: "contact"; name: string; phone: string; time: string }
  | { side: "in"; kind: "receipt"; text: string; code: string; time: string }

// An example conversation between a shop and the Menions assistant (names are illustrative).
const SCRIPT: Msg[] = [
  { side: "in", kind: "buttons", text: "👋 Hi Grace! What would you like to do?", buttons: ["Book a delivery", "My orders"], time: "09:12" },
  { side: "out", kind: "text", text: "Book a delivery", time: "09:12" },
  { side: "in", kind: "text", text: "Who is it for? Pick a recent customer or share a contact 📎", time: "09:12" },
  { side: "out", kind: "contact", name: "Brian K.", phone: "0772 ··· ···", time: "09:13" },
  { side: "in", kind: "text", text: "✅ MNI-0142 booked. 1 drop left today. We've asked Brian for his location.", time: "09:13" },
  { side: "in", kind: "text", text: "📍 Brian shared his location. Finding a rider…", time: "09:21" },
  { side: "in", kind: "text", text: "🛵 Musa is on the way to pick up MNI-0142. Expected in 20–35 min.", time: "09:22" },
  { side: "in", kind: "receipt", text: "Delivery receipt for MNI-0142", code: "RCT-000387", time: "09:58" },
]

function Bubble({ m }: { m: Msg }) {
  const base = "relative max-w-[82%] rounded-2xl px-3 py-2 text-[13px] leading-snug shadow-[0_1px_0_rgb(0_0_0/0.08)]"
  const side = m.side === "out" ? "self-end rounded-tr-sm bg-bubble-out" : "self-start rounded-tl-sm bg-bubble-in"
  const stamp = (
    <span className="mt-1 flex items-center justify-end gap-1 text-[10px] text-foreground/45">
      {m.time}
      {m.side === "out" && <CheckCheckIcon className="size-3 text-sky-500" />}
    </span>
  )
  if (m.kind === "buttons")
    return (
      <div data-msg data-side={m.side} className="flex w-[82%] flex-col gap-1 self-start">
        <div className={cn(base, side, "max-w-full")}>
          {m.text}
          {stamp}
        </div>
        {m.buttons.map((b) => (
          <div key={b} className="rounded-xl bg-bubble-in py-1.5 text-center text-[13px] font-semibold text-sky-600 shadow-[0_1px_0_rgb(0_0_0/0.08)] dark:text-sky-400">
            {b}
          </div>
        ))}
      </div>
    )
  if (m.kind === "contact")
    return (
      <div data-msg data-side={m.side} className={cn(base, side, "w-[62%]")}>
        <div className="flex items-center gap-2 border-b border-foreground/10 pb-2">
          <span className="grid size-8 place-items-center rounded-full bg-foreground/10">
            <UserRoundIcon className="size-4" />
          </span>
          <span className="flex flex-col">
            <span className="font-semibold">{m.name}</span>
            <span className="text-[11px] text-foreground/55">{m.phone}</span>
          </span>
        </div>
        {stamp}
      </div>
    )
  if (m.kind === "receipt")
    return (
      <div data-msg data-side={m.side} className={cn(base, side)}>
        <div className="mb-1.5 flex items-center gap-2 rounded-lg bg-silver/25 px-2 py-1.5">
          <ReceiptTextIcon className="size-4 shrink-0" />
          <span className="font-mono text-[11px] font-medium">{m.code}</span>
        </div>
        🧾 {m.text}
        <span className="block truncate text-sky-600 underline dark:text-sky-400">api.menions.com/r/{m.code}</span>
        {stamp}
      </div>
    )
  return (
    <div data-msg data-side={m.side} className={cn(base, side)}>
      {m.text}
      {stamp}
    </div>
  )
}

export function PhoneDemo({ className }: { className?: string }) {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION_OK, () => {
        const msgs = gsap.utils.toArray<HTMLElement>("[data-msg]")
        const feed = root.current!.querySelector<HTMLElement>("[data-feed]")!
        const typing = root.current!.querySelector<HTMLElement>("[data-typing]")!
        const pin = root.current!.querySelector<HTMLElement>("[data-pin]")!

        gsap.from(root.current, { y: 40, rotate: 4, autoAlpha: 0, duration: 1.1, ease: "power4.out", delay: 0.2 })
        gsap.to(root.current, { y: -10, duration: 3, ease: "sine.inOut", yoyo: true, repeat: -1 })
        gsap.to("[data-dot]", { y: -3, stagger: { each: 0.15, repeat: -1, yoyo: true }, duration: 0.35, ease: "sine.inOut" })

        const tl = gsap.timeline({ repeat: -1, repeatDelay: 1.6, delay: 0.8 })
        tl.set(msgs, { autoAlpha: 0, y: 14, scale: 0.96, display: "none" })
          .set(feed, { y: 0 })
          .set(pin, { autoAlpha: 0, scale: 0.4 })
        msgs.forEach((m, i) => {
          const incoming = m.dataset.side === "in"
          if (incoming && i > 0) {
            tl.set(typing, { display: "flex" }).fromTo(typing, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.2 }).to({}, { duration: 0.7 }).set(typing, { display: "none" })
          }
          tl.set(m, { clearProps: "display" })
            .to(m, { autoAlpha: 1, y: 0, scale: 1, duration: 0.45, ease: "back.out(1.6)" })
            .add(() => {
              const overflow = feed.scrollHeight - feed.parentElement!.clientHeight
              if (overflow > 0) gsap.to(feed, { y: -overflow - 8, duration: 0.5, ease: "power2.out" })
            })
          if (i === 5) tl.to(pin, { autoAlpha: 1, scale: 1, duration: 0.5, ease: "back.out(2.4)" }, "<")
          tl.to({}, { duration: i === msgs.length - 1 ? 3 : 0.9 })
        })
        tl.to(msgs, { autoAlpha: 0, duration: 0.4 })
      })
      return () => mm.revert()
    },
    { scope: root }
  )

  return (
    <div ref={root} className={cn("relative mx-auto w-full max-w-[19rem]", className)}>
      {/* floating location chip */}
      <div data-pin className="absolute -left-10 bottom-16 z-10 hidden items-center gap-2 rounded-full bg-silver px-3 py-2 text-xs font-bold text-[oklch(0.2_0.06_268)] shadow-lg sm:flex">
        <MapPinIcon className="size-4" /> Location shared
      </div>
      <div className="rounded-[2.6rem] bg-[oklch(0.16_0.02_268)] p-2.5 shadow-[0_40px_80px_-30px_rgb(0_0_0/0.6)] ring-1 ring-white/10">
        <div className="relative overflow-hidden rounded-[2.1rem] bg-chat-bg">
          <div className="flex items-center gap-2.5 bg-[oklch(0.42_0.08_165)] px-4 pb-3 pt-6 text-white">
            <span className="grid size-9 place-items-center rounded-full bg-ink text-silver">
              <LogoMark className="h-4" />
            </span>
            <span className="flex flex-col leading-tight">
              <span className="text-sm font-semibold">Menions</span>
              <span className="text-[11px] text-white/75">Business account</span>
            </span>
          </div>
          <div className="relative h-[27rem] overflow-hidden">
            <div data-feed className="flex flex-col gap-2 p-3 text-foreground">
              {SCRIPT.map((m, i) => (
                <Bubble key={i} m={m} />
              ))}
              <div data-typing className="hidden w-fit items-center gap-1 self-start rounded-2xl rounded-tl-sm bg-bubble-in px-3 py-3">
                {[0, 1, 2].map((d) => (
                  <span key={d} data-dot className="size-1.5 rounded-full bg-foreground/40" />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
