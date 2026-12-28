import { site } from "./site"

export const faq = [
  {
    q: "Where do you deliver?",
    a: "Within Kampala's five divisions (Central, Kawempe, Makindye, Nakawa and Rubaga) and along Entebbe Road as far as Kajjansi. Both your shop's pickup point and your customer's location need to be in that area. A location just outside it is checked by our office, which tells you if we can go. We plan to add more areas.",
  },
  {
    q: "Why is your WhatsApp number +56 9 2040 3095?",
    a: `While Meta verifies our own Ugandan number, the Menions assistant answers on a channel run by our WhatsApp provider, Kapso: ${site.channel.display}. Save it as “${site.channel.saveAs}”. It only answers numbers we've activated, so sign up on our Get started page first and we'll WhatsApp you a one-tap activation link. When we move to our own number we'll tell you, and your shop, plan and drops come with you.`,
  },
  {
    q: "Do I need to install an app?",
    a: "No. Everything happens in WhatsApp: registering your shop, choosing a plan, booking, tracking and receipts. Your customers and our riders use WhatsApp too.",
  },
  {
    q: "Can I try Menions before paying?",
    a: "Yes. A new shop can take a free trial instead of buying its first plan: 2 deliveries to use within 5 days. Tap Try free when the assistant shows you the plans. We review your shop as usual, and the 5 days start when we approve it. If a trial delivery fails, the drop comes straight back so you can try again. Then buy your first weekly, monthly or bundle plan during the trial or within 7 days of it ending, and you get 3 extra deliveries on top. It's once per shop, there's nothing to pay for the trial and no card or Mobile Money details are needed. Buying a plan during the trial starts that plan straight away and ends the trial.",
  },
  {
    q: "How do I pay for a plan?",
    a: `By MTN or Airtel Mobile Money, sent to our Menions number${site.momoPayNumber ? ` ${site.momoPayNumber}` : ""}. Pick a plan on WhatsApp and the assistant gives you the amount and a payment reference. Send the money with that reference, tap I've paid, and keep the confirmation SMS. We check each payment and your plan starts as soon as it's confirmed. Every plan payment gets a receipt carrying its URA e-receipt number.`,
  },
  {
    q: "Why does a new shop wait after paying?",
    a: "We check every new shop before its first plan (or free trial) starts, using the details, the 1 to 3 photos of what you sell and the ID of the shop's owner or representative that you send when you register. Once we approve the shop, the plan starts from that moment and your menu opens. If we can't take the shop on, your payment is refunded to your Mobile Money. Renewals start at once.",
  },
  {
    q: "Do I need EFRIS, a TIN or VAT registration?",
    a: "No. Issuing the URA e-receipt is our job as the seller. If your shop is VAT-registered you can add your TIN (menu → Tax details) so it appears on your receipts.",
  },
  {
    q: "Do your riders collect money from my customers?",
    a: "No. We only deliver. Payment for your goods stays between you and your customer, so there is no cash to reconcile with us.",
  },
  {
    q: "What if my customer has never chatted with Menions?",
    a: "After you book, we send you a link to forward to your customer. When they tap it, WhatsApp opens a chat with us, and they can share their location in one tap. Or share it for them: ask where they are, tap Share their location, and send that place (a forwarded location or a Google Maps link works too). Either way, forward them the delivery code message we send you when you book.",
  },
  {
    q: "How do I know the parcel really arrived?",
    a: "The rider photographs the parcel at pickup (2 to 5 photos) and at the door, and can only complete the delivery with the 4-digit code your customer received. You get a delivery receipt the moment it's done.",
  },
  {
    q: "What happens if a delivery fails?",
    a: "A rider can only mark a delivery as failed after checking in at your customer's location, so we know they really got there. You get a failed delivery notice, and the parcel comes back to our office: we tell you when it's there, and you collect it, we bring it back to you, or we send it out again. Our office reviews every failed delivery. If we approve it, your drop goes back on your plan (as long as that plan is still running); if not, we tell you why it stays used. Sending it out again uses a drop only if yours was given back.",
  },
  {
    q: "Can I cancel a booking?",
    a: "Yes, any time before the rider picks the parcel up. The drop goes back to your plan if that plan is still running.",
  },
  {
    q: "When do my drops expire?",
    a: "When your plan ends. A daily plan lasts 24 hours from the moment it starts, so drops you don't use in the evening are still there the next morning. Drops on the No-Expiry Bundle never expire.",
  },
  {
    q: "What happens if I renew before my plan ends?",
    a: "Paying for the same plan again doesn't replace the one you have: the new plan waits and starts when the current one ends or its drops run out. Renewing a Monthly plan as a Monthly plan also earns thank-you drops from last month's unused ones, to use in the first week of the new month.",
  },
]
