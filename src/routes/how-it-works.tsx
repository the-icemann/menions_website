import { useRef, useState } from "react"
import { BikeIcon, PackageOpenIcon, StoreIcon } from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { PageHero } from "@/components/site/page-hero"
import { SectionHeading } from "@/components/site/section-heading"
import { WhatsAppCta } from "@/components/site/whatsapp-cta"
import { site } from "@/content/site"
import { useReveal } from "@/hooks/use-reveal"
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap"
import { ClosingCta } from "./home"

const ONBOARDING = [
  site.channel.active
    ? { title: "Sign up, then say hi", text: `Fill in Get started and we'll WhatsApp you a one-tap activation link. Save ${site.channel.display} as “${site.channel.saveAs}”, our channel while Meta verifies our own number, then send hi. The assistant asks for your shop name, owner, what you sell and how many deliveries you expect a day.` }
    : { title: "Say hi on WhatsApp", text: "Message our number and agree to the privacy notice. The assistant asks for your shop name, owner, what you sell and how many deliveries you expect a day." },
  { title: "Drop your pickup pin", text: "Share your shop's location and add a landmark, building or floor so riders walk straight in. Then send 1 to 3 photos of what you sell." },
  { title: "Choose a plan, or try it free", text: "Daily, weekly, monthly, or the No-Expiry Bundle: we recommend one based on your expected deliveries. New shops can tap Try free instead: 2 free deliveries within 5 days, then 3 extra deliveries on a first weekly, monthly or bundle plan." },
  { title: "Pay by Mobile Money", text: `Send the amount by MTN or Airtel Mobile Money to ${site.momoPayNumber ?? "our Menions number"} with the payment reference we give you, then tap I've paid. Nothing to pay on the free trial.` },
  { title: "Quick review, then start booking", text: "We check new shops before the first plan or trial starts. Once approved, it starts and the menu opens. Renewals start straight away." },
]

const ROLES = [
  {
    id: "shop",
    label: "Shops",
    icon: StoreIcon,
    intro: "Everything from your WhatsApp menu.",
    steps: [
      ["Book a delivery", "Choose a recent customer, share a contact card, or type a name and number. Describe the package and add any notes."],
      ["Forward the delivery code", "Right after you book, we send you a message written to your customer with their 4-digit delivery code. Forward it to them as it is: the rider hands over the parcel only when they give that code. My orders shows it again."],
      ["Send the link, or share the location yourself", "Forward the link we give you and your customer shares their location in one tap. Or ask where they are and tap Share their location."],
      ["Watch it move", "You're told when the customer shares their location, which rider is coming, and when the parcel is picked up."],
      ["Get your receipt", "The moment the code is entered you get a delivery receipt. Check My orders or My plan any time."],
      ["Cancel if plans change", "Cancel any time before pickup and the drop goes back to your plan."],
      ["If a delivery fails", "You're told at once. The parcel comes back to our office and you choose: collect it, have it brought back, or send it out again. We review every failure and give the drop back when we approve it."],
    ],
  },
  {
    id: "customer",
    label: "Customers",
    icon: PackageOpenIcon,
    intro: "Nothing to sign up for. Just WhatsApp.",
    steps: [
      ["Share your location", "You get a message from Menions about your parcel. Tap Send location, or 📎 → Location."],
      ["Add directions", "Optional: tell the rider the gate colour, the floor, or a nearby landmark."],
      ["Get your code", "The shop forwards you a message with your 4-digit delivery code. If you chat with us on WhatsApp, we send it too, with the rider's name, number and an arrival estimate."],
      ["Hand over the code", "Give the code only once the parcel is in your hands. You get your own delivery receipt."],
    ],
  },
  {
    id: "rider",
    label: "Riders",
    icon: BikeIcon,
    intro: "Jobs come to your WhatsApp while you're on shift. Want to ride? See the Jobs page.",
    steps: [
      ["Start your shift", "An hour before your shift, the assistant asks if you're coming. Tap I'm at the office to start, then open the one-time check-in link so we know you're at work."],
      ["Take the bike", "Confirm the electric bike is fine, or report a problem before you ride."],
      ["Accept a job", "Offers show pickup, drop-off and package. The first rider to tap Accept gets the job."],
      ["Pick up", "Use the map link to the shop, take 2 to 5 photos of the parcel and tap Picked up."],
      ["Arrive", "At the customer's location, tap I've arrived and open the check-in link. It confirms you got there, and you can't mark a delivery as failed without it."],
      ["Deliver", "Take a photo, ask for their 4-digit code and type it in. Your rider receipt arrives instantly, with the nearest waiting job. Couldn't deliver? Say why, bring the parcel to the office and tap Parcel at office."],
      ["Hand the bike back", "Tap Go off shift, send 2 or more photos of the bike and its battery level. Problem on a job? Report it in two taps and the office takes over."],
    ],
  },
]

function Timeline() {
  const root = useRef<HTMLOListElement>(null)
  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION_OK, () => {
        gsap.fromTo("[data-line]", { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: { trigger: root.current, start: "top 70%", end: "bottom 60%", scrub: 0.5 } })
        gsap.utils.toArray<HTMLElement>("[data-node]").forEach((node) => {
          gsap.fromTo(
            node,
            { scale: 0.6, backgroundColor: "var(--muted)", color: "var(--muted-foreground)" },
            { scale: 1, backgroundColor: "var(--gold)", color: "oklch(0.2 0.06 268)", duration: 0.4, ease: "back.out(2.5)", scrollTrigger: { trigger: node, start: "top 65%", toggleActions: "play none none reverse" } }
          )
        })
      })
      return () => mm.revert()
    },
    { scope: root }
  )
  return (
    <ol ref={root} className="relative flex flex-col gap-10 pl-16 sm:pl-20">
      <span className="absolute bottom-6 left-[1.4rem] top-6 w-[3px] rounded-full bg-border sm:left-[1.9rem]" aria-hidden="true" />
      <span data-line className="absolute bottom-6 left-[1.4rem] top-6 w-[3px] origin-top rounded-full bg-steel sm:left-[1.9rem]" aria-hidden="true" />
      {ONBOARDING.map((s, i) => (
        <li key={s.title} data-reveal className="relative flex flex-col gap-1.5">
          <span data-node className="absolute -left-16 top-0 grid size-12 place-items-center rounded-full bg-silver font-display text-lg font-extrabold text-[oklch(0.2_0.06_268)] sm:-left-20 sm:size-16 sm:text-2xl">
            {i + 1}
          </span>
          <h3 className="pt-2 text-2xl font-bold sm:pt-4">{s.title}</h3>
          <p className="max-w-xl leading-relaxed text-muted-foreground">{s.text}</p>
        </li>
      ))}
    </ol>
  )
}

function RoleSteps({ steps }: { steps: string[][] }) {
  const root = useRef<HTMLOListElement>(null)
  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION_OK, () => {
        gsap.from("li", { autoAlpha: 0, x: -24, stagger: 0.07, duration: 0.5 })
      })
      return () => mm.revert()
    },
    { scope: root }
  )
  return (
    <ol ref={root} className="grid gap-4 sm:grid-cols-2">
      {steps.map(([title, text], i) => (
        <li key={title} className="flex gap-4 rounded-2xl border bg-card p-5">
          <span className="font-mono text-sm text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
          <span className="flex flex-col gap-1">
            <span className="font-display text-lg font-bold">{title}</span>
            <span className="text-sm leading-relaxed text-muted-foreground">{text}</span>
          </span>
        </li>
      ))}
    </ol>
  )
}

export function HowItWorksPage() {
  const page = useRef<HTMLDivElement>(null)
  const [role, setRole] = useState("shop")
  useReveal(page)

  return (
    <div ref={page}>
      <PageHero
        eyebrow="How it works"
        title="Three people, one chat thread each, zero apps."
        highlight={["zero", "apps."]}
        lede="Shops, customers and riders each talk to the same WhatsApp number. The assistant knows who's writing and shows them only what they need."
      />

      <section className="gutter py-20 sm:py-28">
        <div className="container-site grid gap-14 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="flex flex-col gap-6 lg:sticky lg:top-28 lg:self-start">
            <SectionHeading eyebrow="For shops" title="From hello to first booking." lede="Most shops are set up the same day. Your plan starts once we have confirmed your payment and approved your shop." />
            <WhatsAppCta className="w-fit" />
          </div>
          <Timeline />
        </div>
      </section>

      <section className="gutter bg-muted/50 py-20 sm:py-28">
        <div className="container-site flex flex-col gap-10">
          <SectionHeading eyebrow="Day to day" title="What each person sees." />
          <Tabs value={role} onValueChange={setRole} className="gap-8">
            <TabsList data-reveal className="w-full sm:w-fit">
              {ROLES.map((r) => (
                <TabsTrigger key={r.id} value={r.id} className="min-w-0 px-2 text-[13px] max-[399px]:[&>svg]:hidden min-[400px]:px-3 min-[400px]:text-sm sm:px-5">
                  <r.icon /> {r.label}
                </TabsTrigger>
              ))}
            </TabsList>
            {ROLES.map((r) => (
              <TabsContent key={r.id} value={r.id} className="flex flex-col gap-5">
                <p className="text-lg text-muted-foreground">{r.intro}</p>
                <RoleSteps steps={r.steps} />
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </section>

      <section className="gutter py-20 sm:py-28">
        <div className="container-site grid gap-6 md:grid-cols-3">
          {[
            ["24-hour plans", "A daily plan runs a full 24 hours from when it starts. Buy at 6:30 pm, book until 6:30 pm tomorrow."],
            ["Three receipts per delivery", "The shop, the customer and the rider each get their own copy, sent straight to WhatsApp."],
            ["Office on standby", "Our dispatch team sees riders arrive at customers, watches for failed deliveries and locked codes, steps in to reassign, and makes sure undelivered parcels get back to you."],
          ].map(([t, d]) => (
            <div data-reveal key={t} className="flex flex-col gap-2 border-t-4 border-steel pt-5">
              <h3 className="text-xl font-bold">{t}</h3>
              <p className="leading-relaxed text-muted-foreground">{d}</p>
            </div>
          ))}
        </div>
      </section>

      <ClosingCta />
    </div>
  )
}
