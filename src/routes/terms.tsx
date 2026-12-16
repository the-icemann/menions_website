import { useRef, useState } from "react"
import { FileWarningIcon } from "lucide-react"
import { PageHero } from "@/components/site/page-hero"
import { terms, TERMS_VERSION } from "@/content/terms"
import { site } from "@/content/site"
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap"
import { cn } from "@/lib/utils"

export function TermsPage() {
  const root = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(terms[0].id)

  // Highlight the section being read, and fill the reading-progress bar.
  useGSAP(
    () => {
      terms.forEach((t) => {
        ScrollTrigger.create({
          trigger: `#${t.id}`,
          start: "top 40%",
          end: "bottom 40%",
          onToggle: (self) => self.isActive && setActive(t.id),
        })
      })
      gsap.fromTo("[data-progress]", { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { trigger: "[data-terms]", start: "top 30%", end: "bottom bottom", scrub: 0.3 } })
    },
    { scope: root }
  )

  return (
    <div ref={root}>
      <PageHero eyebrow="Terms of service" title="The rules of the road." highlight={["road."]} lede={`How Menions plans, bookings, deliveries and receipts work. ${TERMS_VERSION}.`} />
      <div className="sticky top-0 z-30 h-1 bg-transparent" aria-hidden="true">
        <div data-progress className="h-full origin-left scale-x-0 bg-steel" />
      </div>

      <section className="gutter py-16 sm:py-20">
        <div className="container-site grid gap-12 lg:grid-cols-[16rem_1fr]">
          <nav aria-label="Sections" className="hidden lg:block">
            <ol className="sticky top-28 flex flex-col gap-1 border-l">
              {terms.map((t) => (
                <li key={t.id}>
                  <a
                    href={`#${t.id}`}
                    className={cn(
                      "-ml-px block border-l-2 py-1.5 pl-4 text-sm transition-colors",
                      active === t.id ? "border-steel font-semibold text-foreground" : "border-transparent text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {t.title.replace(/^\d+\.\s*/, "")}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <article data-terms className="flex min-w-0 max-w-3xl flex-col gap-12">
            <div className="flex gap-3 rounded-2xl border border-steel/40 bg-silver-soft p-5 text-sm leading-relaxed">
              <FileWarningIcon className="mt-0.5 size-5 shrink-0" />
              <p>
                <strong>Draft for review.</strong> These terms describe how the service works today. They are not final until reviewed by a lawyer; section 11 in particular still needs legal advice.
              </p>
            </div>
            {terms.map((t) => (
              <section key={t.id} id={t.id} className="flex scroll-mt-28 flex-col gap-3">
                <h2 className="text-2xl font-extrabold sm:text-3xl">{t.title}</h2>
                {t.body.map((p, i) => (
                  <p key={i} className="leading-relaxed text-muted-foreground">
                    {p}
                  </p>
                ))}
              </section>
            ))}
            <p className="border-t pt-6 text-sm text-muted-foreground">
              How we handle personal data is in our{" "}
              <a href={site.privacyUrl} className="font-semibold text-foreground underline underline-offset-4">
                privacy notice
              </a>
              . Questions about these terms? Contact {site.legalName}, {site.address}
              {site.email ? `, ${site.email}` : ""}
              {site.phone ? `, ${site.phone}` : ""}.
            </p>
          </article>
        </div>
      </section>
    </div>
  )
}
