import { Link } from "@tanstack/react-router"
import { displayNumber, site, whatsappLink } from "@/content/site"
import { Logo } from "./logo"
import { NAV } from "./header"

export function Footer() {
  return (
    <footer className="relative bg-ink text-white">
      <div className="hazard h-2 w-full opacity-90" aria-hidden="true" />
      <div className="gutter py-14 pb-[max(3.5rem,env(safe-area-inset-bottom))]">
        <div className="container-site grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div className="flex max-w-sm flex-col gap-4">
            <Logo className="text-white" />
            <p className="text-white/70">{site.tagline} We deliver; you keep selling.</p>
          </div>
          <div className="flex flex-col gap-3">
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-silver">Pages</span>
            {NAV.map((n) => (
              <Link key={n.to} to={n.to} className="w-fit text-white/80 transition-colors hover:text-silver">
                {n.label}
              </Link>
            ))}
            <a href={site.privacyUrl} className="w-fit text-white/80 transition-colors hover:text-silver">
              Privacy
            </a>
          </div>
          <div className="flex flex-col gap-3 text-white/80">
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-silver">Find us</span>
            <span>{site.address}</span>
            {site.hours && <span>{site.hours}</span>}
            {displayNumber("inquiries") && (
              <a href={whatsappLink("Hi Menions!", "inquiries")!} target="_blank" rel="noreferrer" className="tabular w-fit transition-colors hover:text-silver">
                Questions: {displayNumber("inquiries")}
              </a>
            )}
            {displayNumber("service") && (
              <a href={site.channel.active ? "/get-started" : whatsappLink("Hi Menions!")!} target={site.channel.active ? undefined : "_blank"} rel="noreferrer" className="tabular w-fit transition-colors hover:text-silver">
                Bookings: {displayNumber("service")}
                {site.channel.active && <span className="block text-xs text-white/60">Save as “{site.channel.saveAs}” · sign up to be activated</span>}
              </a>
            )}
            {site.phone && <span className="tabular">{site.phone}</span>}
            {site.email && (
              <a href={`mailto:${site.email}`} className="w-fit break-all transition-colors hover:text-silver">
                {site.email}
              </a>
            )}
          </div>
        </div>
        <div className="container-site mt-12 flex flex-col justify-between gap-3 border-t border-white/10 pt-6 text-sm text-white/50 sm:flex-row">
          <span>© {new Date().getFullYear()} {site.legalName}. {site.name} is operated by {site.legalName}, {site.address}.</span>
          <span>Bookings, tracking and receipts all happen on WhatsApp.</span>
        </div>
      </div>
    </footer>
  )
}
