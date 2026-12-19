/**
 * Contact details shown across the site. Anything left null is hidden or shown as "Coming soon",
 * so the site never shows a made-up number.
 */
export const site = {
  name: "Menions",
  /**
   * Registered business name, exactly as on the registration certificate. Meta checks that it is
   * on the website. Also written in index.html: change both together.
   */
  legalName: "Menions Hub",
  tagline: "Boda deliveries for Kampala shops, booked on WhatsApp.",
  city: "Kampala, Uganda",
  /**
   * The Menions service number: the WhatsApp assistant that registers shops and takes bookings.
   * Digits only. Same number as WHATSAPP_DISPLAY_NUMBER in the backend.
   */
  whatsappNumber: "256772130581" as string | null,
  /**
   * While Meta verifies our own number, the assistant answers on Kapso's sandbox channel, which
   * only reaches numbers we activate by hand. Every "Start on WhatsApp" button then opens the
   * Get started form instead of a chat. Set active to false once we move to whatsappNumber
   * (and WHATSAPP_SANDBOX=false in the backend).
   */
  channel: {
    active: true,
    number: "56920403095",
    display: "+56 9 2040 3095",
    saveAs: "Menions services",
  },
  /**
   * Where shops send plan payments by Mobile Money (MTN or Airtel), as it should be displayed.
   * Same number as MOMO_PAY_NUMBER in the backend. null hides it.
   */
  momoPayNumber: "0772 130581" as string | null,
  /** WhatsApp for questions answered by a person (the contact form sends here). Digits only. */
  inquiriesWhatsapp: "256769850857" as string | null,
  /** Phone number for calls, as it should be displayed, e.g. "+256 7XX XXX XXX". */
  phone: null as string | null,
  email: "menionshub@gmail.com" as string | null,
  /** Principal place of business, as on the registration form. Also in index.html. */
  address: "Nsambya Central, Makindye Division, Kampala, Uganda",
  /** The privacy notice, served by the backend (app/templates/privacy.html). */
  privacyUrl: "https://api.menions.com/privacy",
  /** e.g. "Monday to Saturday, 8:00 to 20:00" */
  hours: null as string | null,
  socials: [] as { label: string; href: string }[],
}

type Line = "service" | "inquiries"

const numberFor = (line: Line) =>
  line === "service" ? (site.channel.active ? site.channel.number : site.whatsappNumber) : site.inquiriesWhatsapp

/** A click-to-chat link with a message ready to send, or null if that number isn't set. */
export function whatsappLink(text: string, line: Line = "service"): string | null {
  const number = numberFor(line)
  if (!number) return null
  return `https://wa.me/${number.replace(/\D/g, "")}?text=${encodeURIComponent(text)}`
}

/** "256772130581" -> "+256 772 130 581" */
export function displayNumber(line: Line): string | null {
  const d = numberFor(line)?.replace(/\D/g, "")
  if (!d) return null
  if (line === "service" && site.channel.active) return site.channel.display
  return d.length === 12 ? `+${d.slice(0, 3)} ${d.slice(3, 6)} ${d.slice(6, 9)} ${d.slice(9)}` : `+${d}`
}
