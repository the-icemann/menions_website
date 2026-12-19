import { useRef, useState } from "react"
import { Link } from "@tanstack/react-router"
import { MenuIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { site } from "@/content/site"
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap"
import { Logo } from "./logo"
import { ThemeToggle } from "./theme-toggle"
import { WhatsAppCta } from "./whatsapp-cta"

export const NAV = [
  { to: "/", label: "Home" },
  { to: "/how-it-works", label: "How it works" },
  { to: "/pricing", label: "Pricing" },
  { to: "/jobs", label: "Jobs" },
  { to: "/terms", label: "Terms" },
  { to: "/contact", label: "Contact" },
] as const

export function Header() {
  const ref = useRef<HTMLElement>(null)
  const [open, setOpen] = useState(false)

  useGSAP(
    () => {
      // Hide on scroll down, show on scroll up; gain a solid background once off the top.
      const show = gsap.quickTo(ref.current, "yPercent", { duration: 0.35, ease: "power2.out" })
      ScrollTrigger.create({
        start: 0,
        end: "max",
        onUpdate: (self) => {
          const y = self.scroll()
          ref.current?.toggleAttribute("data-scrolled", y > 24)
          show(self.direction === 1 && y > 320 ? -110 : 0)
        },
      })
    },
    { scope: ref }
  )

  return (
    <header
      ref={ref}
      className="group/header fixed inset-x-0 top-0 z-40 pt-[env(safe-area-inset-top,0px)] transition-colors duration-300 data-[scrolled]:bg-background/85 data-[scrolled]:shadow-[0_1px_0_var(--border)] data-[scrolled]:backdrop-blur-md"
    >
      {site.channel.active && (
        <Link
          to="/get-started"
          className="block bg-silver px-4 py-1.5 text-center text-xs font-semibold text-[oklch(0.2_0.06_268)] outline-none hover:underline focus-visible:underline sm:text-sm"
        >
          Our WhatsApp for now: <span className="tabular">{site.channel.display}</span>. Save it as “{site.channel.saveAs}” and sign up to be activated →
        </Link>
      )}
      <div className="gutter">
        <div className="container-site flex h-16 items-center justify-between gap-4">
          <Link to="/" className="rounded-md text-white outline-none focus-visible:ring-[3px] focus-visible:ring-ring/60 group-data-[scrolled]/header:text-foreground" aria-label={`${site.legalName} home`}>
            <span data-header-logo className="inline-flex">
              <Logo name={site.legalName} />
            </span>
          </Link>

          <nav className="hidden items-center gap-1 min-[920px]:flex" aria-label="Main">
            {NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                activeOptions={{ exact: item.to === "/" }}
                className="relative whitespace-nowrap rounded-full px-2.5 py-2 lg:px-3.5 text-sm font-semibold text-white/80 transition-colors hover:text-white group-data-[scrolled]/header:text-muted-foreground group-data-[scrolled]/header:hover:text-foreground data-[status=active]:text-white group-data-[scrolled]/header:data-[status=active]:text-foreground"
              >
                {({ isActive }) => (
                  <>
                    {item.label}
                    {isActive && <span className="absolute inset-x-2.5 -bottom-0.5 lg:inset-x-3.5 h-[3px] rounded-full bg-gold group-data-[scrolled]/header:bg-steel" />}
                  </>
                )}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-1">
            <ThemeToggle className="text-white group-data-[scrolled]/header:text-foreground" />
            <WhatsAppCta size="sm" className="hidden sm:inline-flex">
              Get started
            </WhatsAppCta>
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="text-white min-[920px]:hidden group-data-[scrolled]/header:text-foreground" aria-label="Open menu">
                  <MenuIcon className="size-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="gap-0 p-0">
                <SheetHeader className="border-b px-6 py-5">
                  <SheetTitle asChild>
                    <span>
                      <Logo name={site.legalName} />
                    </span>
                  </SheetTitle>
                  <SheetDescription>Boda deliveries for Kampala shops.</SheetDescription>
                </SheetHeader>
                <nav className="flex flex-col p-3" aria-label="Mobile">
                  {NAV.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      activeOptions={{ exact: item.to === "/" }}
                      onClick={() => setOpen(false)}
                      className="rounded-lg px-4 py-3.5 font-display text-2xl font-bold text-muted-foreground transition-colors hover:bg-muted hover:text-foreground data-[status=active]:text-foreground"
                    >
                      {item.label}
                    </Link>
                  ))}
                </nav>
                <div className="mt-auto border-t p-6 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
                  <WhatsAppCta className="w-full">Get started</WhatsAppCta>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  )
}
