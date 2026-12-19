import { useMemo, useRef, useState } from "react"
import { getRouteApi } from "@tanstack/react-router"
import { BikeIcon, Building2Icon, ClockIcon, CopyIcon, MailIcon, MapPinIcon, MessageCircleIcon, PhoneIcon, SendIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { PageHero } from "@/components/site/page-hero"
import { displayNumber, site, whatsappLink } from "@/content/site"
import { useReveal } from "@/hooks/use-reveal"
import { gsap, useGSAP } from "@/lib/gsap"
import { cn } from "@/lib/utils"

export const TOPICS = [
  { id: "merchant", label: "Register my shop" },
  { id: "rider", label: "Ride with Menions" },
  { id: "delivery", label: "A delivery" },
  { id: "billing", label: "Plans & payment" },
  { id: "other", label: "Something else" },
] as const
export type Topic = (typeof TOPICS)[number]["id"]

const route = getRouteApi("/contact")

export function ContactPage() {
  const page = useRef<HTMLDivElement>(null)
  const form = useRef<HTMLFormElement>(null)
  const { topic = "merchant" } = route.useSearch()
  const navigate = route.useNavigate()
  const [name, setName] = useState("")
  const [business, setBusiness] = useState("")
  const [message, setMessage] = useState("")
  const [copied, setCopied] = useState(false)
  const [error, setError] = useState("")
  useReveal(page)

  const topicLabel = TOPICS.find((t) => t.id === topic)!.label
  const composed = useMemo(
    () => [`Hi Menions! (${topicLabel})`, name && `Name: ${name}`, business && `Business: ${business}`, message].filter(Boolean).join("\n"),
    [topicLabel, name, business, message]
  )
  const waHref = whatsappLink(composed, "inquiries")

  useGSAP(() => {
    gsap.fromTo("[data-preview]", { scale: 0.98, autoAlpha: 0.6 }, { scale: 1, autoAlpha: 1, duration: 0.3 })
  }, { scope: form, dependencies: [topic] })

  const channels = [
    { icon: Building2Icon, label: "Registered business name", value: site.legalName, href: null },
    { icon: MessageCircleIcon, label: "Questions (WhatsApp, answered by our team)", value: displayNumber("inquiries"), href: whatsappLink("Hi Menions!", "inquiries") },
    site.channel.active
      ? { icon: BikeIcon, label: `Register & book: our WhatsApp channel for now (save it as “${site.channel.saveAs}”). Sign up first to be activated`, value: displayNumber("service"), href: "/get-started" }
      : { icon: BikeIcon, label: "Register & book (Menions WhatsApp assistant)", value: displayNumber("service"), href: whatsappLink("Hi Menions, I'd like to register my shop.") },
    { icon: PhoneIcon, label: "Call us", value: site.phone, href: site.phone ? `tel:${site.phone.replace(/\s/g, "")}` : null },
    { icon: MailIcon, label: "Email", value: site.email, href: site.email ? `mailto:${site.email}` : null },
    { icon: MapPinIcon, label: "Based in", value: site.address, href: null },
    { icon: ClockIcon, label: "Office hours", value: site.hours, href: null },
  ]

  function submit(e: React.FormEvent) {
    e.preventDefault()
    if (!message.trim()) {
      setError("Write a short message so we know how to help.")
      gsap.fromTo("#message", { x: -8 }, { x: 0, duration: 0.5, ease: "elastic.out(1, 0.3)" })
      return
    }
    setError("")
    if (waHref) {
      window.open(waHref, "_blank", "noopener")
      return
    }
    navigator.clipboard?.writeText(composed).then(
      () => {
        setCopied(true)
        setTimeout(() => setCopied(false), 2500)
      },
      () => setError("Couldn't copy automatically. Select the preview text and copy it.")
    )
  }

  return (
    <div ref={page}>
      <PageHero eyebrow="Contact" title="Talk to a person, on the app you already use." highlight={["person,"]} lede="Questions go to our team on WhatsApp. Write your message here and we'll open the chat for you. To register your shop or book a delivery, message the Menions assistant directly." />

      <section className="gutter py-20 sm:py-24">
        <div className="container-site grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          <ul className="flex flex-col gap-3">
            {channels.filter((c) => c.value).map((c) => {
              const body = (
                <>
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-silver text-[oklch(0.2_0.06_268)]">
                    <c.icon className="size-5" />
                  </span>
                  <span className="flex min-w-0 flex-col">
                    <span className="text-sm text-muted-foreground">{c.label}</span>
                    <span className={cn("break-words font-semibold", !c.value && "text-muted-foreground italic")}>{c.value ?? "Coming soon"}</span>
                  </span>
                </>
              )
              return (
                <li data-reveal key={c.label}>
                  {c.href ? (
                    <a href={c.href} target={c.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="flex items-center gap-4 rounded-2xl border bg-card p-4 transition-colors hover:border-foreground/30">
                      {body}
                    </a>
                  ) : (
                    <div className="flex items-center gap-4 rounded-2xl border bg-card p-4">{body}</div>
                  )}
                </li>
              )
            })}
          </ul>

          <form ref={form} data-reveal onSubmit={submit} noValidate className="flex flex-col gap-6 rounded-3xl border bg-card p-6 sm:p-8">
            <fieldset className="flex flex-col gap-3">
              <legend className="mb-3 text-sm font-semibold">What's it about?</legend>
              <div className="flex flex-wrap gap-2">
                {TOPICS.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    aria-pressed={t.id === topic}
                    onClick={() => navigate({ search: { topic: t.id }, replace: true, resetScroll: false })}
                    className={cn(
                      "rounded-full border px-4 py-2 text-sm font-semibold transition-colors outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50",
                      t.id === topic ? "border-transparent bg-foreground text-background" : "hover:border-foreground/40"
                    )}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </fieldset>
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="flex flex-col gap-2">
                <Label htmlFor="name">Your name</Label>
                <Input id="name" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" placeholder="Grace Namata" />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="business">{topic === "rider" ? "Area you ride in" : "Business name"}</Label>
                <Input id="business" value={business} onChange={(e) => setBusiness(e.target.value)} placeholder={topic === "rider" ? "Ntinda, Kireka…" : "Grace's Boutique"} />
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="message">Message</Label>
              <Textarea id="message" value={message} onChange={(e) => setMessage(e.target.value)} aria-invalid={!!error} placeholder="Tell us what you need…" />
              {error && <p className="text-sm text-destructive">{error}</p>}
            </div>
            <div data-preview className="flex flex-col gap-2 rounded-2xl bg-chat-bg p-4">
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">Preview of your WhatsApp message</span>
              <p className="w-fit max-w-full self-end whitespace-pre-wrap break-words rounded-2xl rounded-tr-sm bg-bubble-out px-3 py-2 text-sm">{composed}</p>
            </div>
            <Button type="submit" variant={waHref ? "whatsapp" : "default"} size="lg" className="w-full sm:w-fit">
              {waHref ? (
                <>
                  <SendIcon /> Open in WhatsApp
                </>
              ) : (
                <>
                  <CopyIcon /> {copied ? "Copied!" : "Copy message"}
                </>
              )}
            </Button>
            {!waHref && <p className="text-sm text-muted-foreground">Our WhatsApp number goes live soon. Until then, copy your message and send it to us once it's listed above.</p>}
            {waHref && (
              <p className="text-sm text-muted-foreground">
                Sends to our team on {displayNumber("inquiries")}.{site.email && <> Prefer email? Write to <a className="font-semibold text-foreground underline underline-offset-4" href={`mailto:${site.email}`}>{site.email}</a>.</>}
              </p>
            )}
          </form>
        </div>
      </section>
    </div>
  )
}
