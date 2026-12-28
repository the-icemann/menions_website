import { useRef, useState } from "react"
import { getRouteApi, Link } from "@tanstack/react-router"
import { BikeIcon, CheckCircle2Icon, LoaderCircleIcon, MessageCircleIcon, StoreIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { PageHero } from "@/components/site/page-hero"
import { site, whatsappLink } from "@/content/site"
import { useReveal } from "@/hooks/use-reveal"
import { gsap } from "@/lib/gsap"
import { cn } from "@/lib/utils"

export type SignupKind = "shop" | "rider"
const route = getRouteApi("/get-started")

type Sent = "ok" | "known"

/** Kampala mobile numbers: 07XXXXXXXX, 2567XXXXXXXX or +2567XXXXXXXX. The backend checks again. */
const UG_MOBILE = /^(?:\+?256|0)7\d{8}$/

export function GetStartedPage() {
  const page = useRef<HTMLDivElement>(null)
  const { as: kind = "shop" } = route.useSearch()
  const navigate = route.useNavigate()
  const [name, setName] = useState("")
  const [phone, setPhone] = useState("")
  const [shopName, setShopName] = useState("")
  const [sells, setSells] = useState("")
  const [area, setArea] = useState("")
  const [agreed, setAgreed] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState("")
  const [sent, setSent] = useState<Sent | null>(null)
  useReveal(page)

  function shake(id: string, message: string) {
    setError(message)
    gsap.fromTo(`#${id}`, { x: -8 }, { x: 0, duration: 0.5, ease: "elastic.out(1, 0.3)" })
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    if (name.trim().length < 2) return shake("name", "Please type your name.")
    if (!UG_MOBILE.test(phone.replace(/[\s()-]/g, ""))) return shake("phone", "Please type your WhatsApp number, like 0772 123456.")
    if (kind === "shop" && shopName.trim().length < 2) return shake("shop", "Please type your shop's name.")
    if (!agreed) return shake("agree", "Please tick the box so we can message you on WhatsApp.")
    setError("")
    setBusy(true)
    try {
      const response = await fetch("/api/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind, name, phone, shop_name: kind === "shop" ? shopName : null, sells: kind === "shop" ? sells : null, area, agreed }),
      })
      const body = await response.json().catch(() => ({}))
      if (response.ok && (body.status === "ok" || body.status === "known")) {
        setSent(body.status)
        window.scrollTo({ top: 0, behavior: "smooth" })
      } else if (body.error === "phone") {
        shake("phone", "That doesn't look like a Ugandan mobile number.")
      } else {
        setError("Something went wrong sending your details. Please try again, or message us on WhatsApp.")
      }
    } catch {
      setError("We couldn't reach our server. Check your connection and try again.")
    } finally {
      setBusy(false)
    }
  }

  if (sent) return <Done kind={kind} known={sent === "known"} />

  const question = whatsappLink("Hi Menions! I have a question about signing up.", "inquiries")
  return (
    <div ref={page}>
      <PageHero
        eyebrow="Get started"
        title="Start with Menions in two minutes."
        highlight={["two", "minutes."]}
        lede={
          <>
            Tell us who you are and we'll WhatsApp you an activation code. For now our WhatsApp channel is{" "}
            <b className="tabular text-white">{site.channel.display}</b>, so you'll save it as <b className="text-white">{site.channel.saveAs}</b>.
          </>
        }
      />

      <section className="gutter py-16 sm:py-20">
        <div className="container-site grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          <form data-reveal onSubmit={submit} noValidate className="flex flex-col gap-6 rounded-3xl border bg-card p-6 sm:p-8">
            <fieldset className="flex flex-col gap-3">
              <legend className="mb-3 text-sm font-semibold">I want to…</legend>
              <div className="grid gap-3 sm:grid-cols-2">
                {([["shop", StoreIcon, "Send deliveries", "I run a shop in Kampala"], ["rider", BikeIcon, "Ride with Menions", "I want to deliver on shift"]] as const).map(
                  ([id, Icon, title, text]) => (
                    <button
                      key={id}
                      type="button"
                      aria-pressed={kind === id}
                      onClick={() => navigate({ search: { as: id }, replace: true, resetScroll: false })}
                      className={cn(
                        "flex items-center gap-3 rounded-2xl border p-4 text-left transition-colors outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50",
                        kind === id ? "border-transparent bg-foreground text-background" : "hover:border-foreground/40"
                      )}
                    >
                      <Icon className="size-6 shrink-0" />
                      <span className="flex flex-col">
                        <span className="font-semibold">{title}</span>
                        <span className={cn("text-sm", kind === id ? "text-background/70" : "text-muted-foreground")}>{text}</span>
                      </span>
                    </button>
                  )
                )}
              </div>
            </fieldset>

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="flex flex-col gap-2">
                <Label htmlFor="name">Your name</Label>
                <Input id="name" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" placeholder="Grace Namata" maxLength={80} />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="phone">Your WhatsApp number</Label>
                <Input id="phone" value={phone} onChange={(e) => setPhone(e.target.value)} autoComplete="tel" inputMode="tel" placeholder="0772 123456" maxLength={20} />
              </div>
              {kind === "shop" && (
                <>
                  <div className="flex flex-col gap-2">
                    <Label htmlFor="shop">Shop name</Label>
                    <Input id="shop" value={shopName} onChange={(e) => setShopName(e.target.value)} placeholder="Grace's Boutique" maxLength={80} />
                  </div>
                  <div className="flex flex-col gap-2">
                    <Label htmlFor="sells">What you sell</Label>
                    <Input id="sells" value={sells} onChange={(e) => setSells(e.target.value)} placeholder="Clothes, shoes…" maxLength={120} />
                  </div>
                </>
              )}
              <div className="flex flex-col gap-2 sm:col-span-2">
                <Label htmlFor="area">{kind === "shop" ? "Where's your shop?" : "Where do you live?"}</Label>
                <Input id="area" value={area} onChange={(e) => setArea(e.target.value)} placeholder={kind === "shop" ? "Kikuubo, Nakasero…" : "Ntinda, Kireka…"} maxLength={80} />
              </div>
            </div>

            <label id="agree" className="flex items-start gap-3 text-sm leading-relaxed">
              <input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} className="mt-1 size-4 shrink-0 accent-current" />
              <span>
                Menions may contact me on WhatsApp about signing up. I've read the{" "}
                <a href={site.privacyUrl} target="_blank" rel="noreferrer" className="underline underline-offset-4">
                  privacy notice
                </a>{" "}
                and the{" "}
                <Link to="/terms" className="underline underline-offset-4">
                  terms
                </Link>
                .
              </span>
            </label>

            {error && (
              <p role="alert" className="text-sm font-semibold text-destructive">
                {error}
              </p>
            )}
            <Button type="submit" variant="gold" size="lg" disabled={busy} className="w-full sm:w-fit">
              {busy ? <LoaderCircleIcon className="animate-spin" /> : <MessageCircleIcon />}
              {busy ? "Sending…" : "Send my details"}
            </Button>
          </form>

          <aside data-reveal className="flex flex-col gap-5">
            <h2 className="text-2xl font-bold">What happens next</h2>
            <Steps kind={kind} />
            {question && (
              <p className="text-sm text-muted-foreground">
                A question first?{" "}
                <a href={question} target="_blank" rel="noreferrer" className="underline underline-offset-4">
                  Ask our team on WhatsApp
                </a>
                .
              </p>
            )}
          </aside>
        </div>
      </section>
    </div>
  )
}

function Steps({ kind }: { kind: SignupKind }) {
  const steps = [
    ["We WhatsApp you a code", "Someone from our team sends you a short message with a one-tap activation link, usually within working hours the same day."],
    [`Save ${site.channel.display} as “${site.channel.saveAs}”`, "It's our WhatsApp channel while Meta verifies our own Ugandan number. It's run by our WhatsApp provider, Kapso."],
    ["Tap the link within 15 minutes", "It sends your code to Menions services and switches your number on."],
    [
      "Send “hi”",
      kind === "shop"
        ? "The assistant registers your shop (have your National ID or passport ready), you choose a plan, and after a quick check you can book deliveries."
        : "The assistant takes your rider application: your details, permit and ID photos. The office then calls you.",
    ],
  ]
  return (
    <ol className="flex flex-col gap-4">
      {steps.map(([title, text], i) => (
        <li key={title} className="flex gap-4">
          <span className="grid size-9 shrink-0 place-items-center rounded-full bg-silver font-display font-extrabold text-[oklch(0.2_0.06_268)]">{i + 1}</span>
          <span className="flex flex-col gap-1">
            <span className="font-semibold">{title}</span>
            <span className="text-sm leading-relaxed text-muted-foreground">{text}</span>
          </span>
        </li>
      ))}
    </ol>
  )
}

function Done({ kind, known }: { kind: SignupKind; known: boolean }) {
  const chat = `https://wa.me/${site.channel.number}?text=${encodeURIComponent("hi")}`
  return (
    <PageHero
      eyebrow={known ? "You're already with us" : "Details received"}
      title={known ? "Welcome back." : "Thank you! Watch your WhatsApp."}
      highlight={known ? ["back."] : ["WhatsApp."]}
      lede={
        known ? (
          <>
            Your number is already registered. Message <b className="text-white">{site.channel.saveAs}</b> on{" "}
            <b className="tabular text-white">{site.channel.display}</b> to carry on.
          </>
        ) : (
          <>
            We'll WhatsApp you an activation code soon. Meanwhile, save <b className="tabular text-white">{site.channel.display}</b> in your contacts as{" "}
            <b className="text-white">{site.channel.saveAs}</b>: that's where you'll {kind === "shop" ? "register your shop and book deliveries" : "apply and get your jobs"}.
          </>
        )
      }
    >
      <div className="flex flex-wrap gap-3">
        {known && (
          <Button asChild variant="gold" size="lg">
            <a href={chat} target="_blank" rel="noreferrer">
              <MessageCircleIcon /> Open {site.channel.saveAs}
            </a>
          </Button>
        )}
        <Button asChild variant="outline" size="lg" className="bg-transparent text-white hover:bg-white/10 hover:text-white">
          <Link to="/how-it-works">
            <CheckCircle2Icon /> See how it works
          </Link>
        </Button>
      </div>
    </PageHero>
  )
}
