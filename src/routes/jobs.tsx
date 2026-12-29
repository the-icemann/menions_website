import { useRef } from "react"
import { Link } from "@tanstack/react-router"
import {
  ArrowRightIcon,
  BatteryChargingIcon,
  BikeIcon,
  CalendarClockIcon,
  CameraIcon,
  FileTextIcon,
  HomeIcon,
  IdCardIcon,
  MapPinCheckIcon,
  RepeatIcon,
  ShieldCheckIcon,
  SmartphoneIcon,
  UserCheckIcon,
  UsersRoundIcon,
  ZapIcon,
} from "lucide-react"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { PageHero } from "@/components/site/page-hero"
import { SectionHeading } from "@/components/site/section-heading"
import { WhatsAppCta } from "@/components/site/whatsapp-cta"
import { useReveal } from "@/hooks/use-reveal"
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap"

/**
 * Jobs: riding with Menions. Written from the backend's rider flow (app/bots/apply.py,
 * app/riders.py, app/shifts.py, app/bots/terms.py; README "Rider shifts and bikes") and the rider
 * contract of employment. Keep them in step.
 */

const APPLY_MESSAGE = "rider"

const NEEDS = [
  { icon: IdCardIcon, title: "National ID", text: "Your NIN (14 letters and digits) and a photo of the card." },
  { icon: FileTextIcon, title: "Driving permit", text: "Your permit number and a photo of the permit." },
  { icon: HomeIcon, title: "LC1 letter", text: "A photo of a letter from your LC1, and where you live: village or zone and parish." },
  { icon: UsersRoundIcon, title: "A guarantor", text: "Someone who knows you well and vouches for you, like a relative or employer: their name and phone number." },
  { icon: CameraIcon, title: "A selfie", text: "So the office knows who to expect at the bike." },
  { icon: SmartphoneIcon, title: "A smartphone", text: "Your own working smartphone with WhatsApp, data and enough charge for a whole shift: jobs, check-ins and bike handovers all happen there." },
  { icon: BikeIcon, title: "No bike needed", text: "Every Menions rider rides one of our electric bikes. We don't take riders on their own motorbikes." },
]

const STEPS = [
  { title: "Send “rider” on WhatsApp", text: "Message the Menions number, or tap Ride with us. The assistant first shows you the terms: the job, what you need, and what we record while you work. Agree, and it walks you through the questions, one at a time." },
  { title: "Send your details and photos", text: "Name, permit, NIN, where you live, your guarantor, then the four photos. Check the summary and tap Submit." },
  { title: "The office checks your application", text: "We look at every detail and may call your guarantor. You may be asked to bring the originals. You get the answer on WhatsApp." },
  { title: "Sign your contract, get your bike and your shift", text: "Approved riders are employed by Menions Hub: you sign a contract of employment at the office, starting with a 2-week probation. Then you're put on the roster: each electric bike is shared by two riders, one in group A and one in group B." },
  { title: "Start riding", text: "An hour before each shift the assistant asks if you're coming. Tap I'm at the office to start, and jobs come straight to your WhatsApp." },
]

const SHIFT = [
  { icon: CalendarClockIcon, title: "Two shifts a day", text: "We work Monday to Saturday. The working day runs 07:00 to 21:00 (Kampala time), split at 14:00 into a day shift and an evening shift." },
  { icon: RepeatIcon, title: "Swap every 14 days", text: "Group A and group B swap day and evening shifts every two weeks, so nobody is stuck on evenings." },
  { icon: ZapIcon, title: "Start on time", text: "You can start from an hour before your shift. After 07:00 / 14:00 you're marked late, and after 08:30 / 15:30 the bike can only be released by the office." },
  { icon: MapPinCheckIcon, title: "Check in with one tap", text: "Each shift start sends you a one-time link that reads your phone's location once, so the office knows you're at work." },
  { icon: BatteryChargingIcon, title: "Hand the bike back", text: "Tap Go off shift, send 2 or more photos of the bike and its battery level. It's due 15 minutes after your shift ends, so the next rider can start." },
  { icon: UserCheckIcon, title: "Covering a shift", text: "When a rostered rider can't come, the office may ask another rider to cover the shift on that bike." },
]

const ON_SHIFT = [
  ["Accept a job", "Offers show the pickup, the drop-off and the package. The first rider to tap Accept gets it."],
  ["Pick up", "Follow the map link to the shop, take 2 to 5 photos of the parcel and tap Picked up."],
  ["Arrive", "At the customer, tap I've arrived and open the check-in link, so the office knows you got there."],
  ["Deliver", "Take a photo and type in the customer's 4-digit code. Your rider receipt arrives instantly."],
  ["Next job", "You're offered the waiting job nearest to where you just delivered, until the last 30 minutes of your shift."],
  ["Report a problem", "Customer unreachable, refused, or wrong address? Once you've checked in there, tap Couldn't deliver and say why. Bring the parcel back to the office and tap Parcel at office."],
  ["No cash", "You never collect money for goods. Payment stays between the shop and its customer."],
]

const QUESTIONS = [
  {
    q: "Do I need my own motorbike?",
    a: "No, and you can't use one. Every Menions rider works on one of our electric bikes, on a rostered shift. That way every bike, handover and delivery can be accounted for.",
  },
  {
    q: "Am I employed, or a contractor?",
    a: "Employed. Approved riders sign a contract of employment with Menions Hub at the office, starting with a 2-week probation. The contract sets out your pay, leave, the bike and everything else.",
  },
  {
    q: "Is there an app to install?",
    a: "No. Everything happens in WhatsApp: applying, starting your shift, taking jobs, photos, delivery codes and handing the bike back. The check-in link opens in your phone's browser.",
  },
  {
    q: "What happens to my details?",
    a: "We use them to check who you are and to call your guarantor. If one of our bikes isn't returned, we give them to Spiro (the bike provider) and the police. On shift we keep your shift times, jobs, bike and parcel photos, and your phone's location only at the moment you open a check-in link (at the start of a shift, now and then between jobs, when you arrive at a customer and when you bring a parcel back), never in the background. Separately, each bike has a GPS tracker from Spiro that records where the bike is at all times: we use it to protect the bikes and to check movements during a shift. Ask us any time what we hold about you.",
  },
  {
    q: "What if the bike has a problem when I take it?",
    a: "Before you ride, the assistant asks whether the bike is fine or has a problem. Report it there so it isn't put down to you. If the previous rider hasn't handed it back yet, your shift starts on time but on hold, and you're told the moment the bike is back.",
  },
  {
    q: "What if I can't work my shift?",
    a: "Tap I can't come on the message before your shift, as early as you can, so another rider can cover. If you started a shift by mistake, tap Not working and the office is told.",
  },
]

function Steps() {
  const root = useRef<HTMLOListElement>(null)
  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION_OK, () => {
        gsap.fromTo("[data-line]", { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: { trigger: root.current, start: "top 70%", end: "bottom 60%", scrub: 0.5 } })
      })
      return () => mm.revert()
    },
    { scope: root }
  )
  return (
    <ol ref={root} className="relative flex flex-col gap-10 pl-16 sm:pl-20">
      <span className="absolute bottom-6 left-[1.4rem] top-6 w-[3px] rounded-full bg-border sm:left-[1.9rem]" aria-hidden="true" />
      <span data-line className="absolute bottom-6 left-[1.4rem] top-6 w-[3px] origin-top rounded-full bg-steel sm:left-[1.9rem]" aria-hidden="true" />
      {STEPS.map((s, i) => (
        <li key={s.title} data-reveal className="relative flex flex-col gap-1.5">
          <span className="absolute -left-16 top-0 grid size-12 place-items-center rounded-full bg-silver font-display text-lg font-extrabold text-[oklch(0.2_0.06_268)] sm:-left-20 sm:size-16 sm:text-2xl">
            {i + 1}
          </span>
          <h3 className="pt-2 text-2xl font-bold sm:pt-4">{s.title}</h3>
          <p className="max-w-xl leading-relaxed text-muted-foreground">{s.text}</p>
        </li>
      ))}
    </ol>
  )
}

function ApplyCta({ className }: { className?: string }) {
  return (
    <WhatsAppCta message={APPLY_MESSAGE} as="rider" className={className}>
      Apply on WhatsApp
    </WhatsAppCta>
  )
}

export function JobsPage() {
  const page = useRef<HTMLDivElement>(null)
  useReveal(page)

  return (
    <div ref={page}>
      <PageHero
        eyebrow="Jobs · Ride with Menions"
        title="Ride electric. Get jobs on WhatsApp."
        highlight={["electric."]}
        lede="We're looking for boda riders in Kampala. Apply in a single WhatsApp chat, share an electric bike on a fixed roster, and get delivery jobs straight to your phone."
      >
        <div className="flex flex-wrap gap-3">
          <ApplyCta />
        </div>
      </PageHero>

      <section className="gutter py-20 sm:py-28">
        <div className="container-site flex flex-col gap-12">
          <SectionHeading eyebrow="Before you apply" title="What you'll need." lede="Have these ready on your phone. The assistant asks for them one at a time and checks each one as you go." />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {NEEDS.map((n) => (
              <div data-reveal key={n.title} className="flex flex-col gap-3 rounded-3xl border bg-card p-6">
                <span className="grid size-11 place-items-center rounded-xl bg-silver text-[oklch(0.2_0.06_268)]">
                  <n.icon className="size-5" />
                </span>
                <h3 className="text-lg font-bold">{n.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{n.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="gutter bg-muted/50 py-20 sm:py-28">
        <div className="container-site grid gap-14 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="flex flex-col gap-6 lg:sticky lg:top-28 lg:self-start">
            <SectionHeading eyebrow="How to apply" title="From hello to your first shift." lede="All on WhatsApp. No forms, no office queue." />
            <ApplyCta className="w-fit" />
          </div>
          <Steps />
        </div>
      </section>

      <section className="gutter py-20 sm:py-28">
        <div className="container-site flex flex-col gap-12">
          <SectionHeading eyebrow="Shifts and bikes" title="A fixed roster, a shared electric bike." lede="You always know when you're working and which bike is yours for the shift." />
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {SHIFT.map((s) => (
              <div data-reveal key={s.title} className="flex flex-col gap-3 border-t-4 border-steel pt-5">
                <s.icon className="size-6 text-foreground/70" />
                <h3 className="text-xl font-bold">{s.title}</h3>
                <p className="leading-relaxed text-muted-foreground">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="gutter bg-ink py-20 text-white sm:py-28 dark:bg-ink-2">
        <div className="container-site flex flex-col gap-10">
          <SectionHeading invert eyebrow="On shift" title="Every job, start to finish, in one chat." />
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {ON_SHIFT.map(([title, text], i) => (
              <li data-reveal key={title} className="flex gap-4 rounded-2xl border border-white/10 bg-white/5 p-5">
                <span className="font-mono text-sm text-silver">{String(i + 1).padStart(2, "0")}</span>
                <span className="flex flex-col gap-1">
                  <span className="font-display text-lg font-bold">{title}</span>
                  <span className="text-sm leading-relaxed text-white/70">{text}</span>
                </span>
              </li>
            ))}
          </ol>
          <p data-reveal className="flex items-start gap-3 text-sm text-white/60">
            <ShieldCheckIcon className="mt-0.5 size-5 shrink-0 text-gold" />
            Our bikes are tracked by GPS, and every shift, check-in and bike handover is recorded, so a rider who does the job right is never blamed for someone else's mistake.
          </p>
        </div>
      </section>

      <section className="gutter py-20 sm:py-28">
        <div className="container-site grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="flex flex-col gap-6">
            <SectionHeading eyebrow="Questions" title="Things riders ask us first." />
            <Link to="/contact" search={{ topic: "rider" }} className="group flex w-fit items-center gap-2 font-semibold">
              Ask the office something else
              <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
          <Accordion data-reveal type="single" collapsible className="rounded-3xl border bg-card px-6">
            {QUESTIONS.map((f, i) => (
              <AccordionItem key={f.q} value={`q${i}`}>
                <AccordionTrigger>{f.q}</AccordionTrigger>
                <AccordionContent>{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>
    </div>
  )
}
