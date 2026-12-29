/**
 * Terms of service. Written from how the Menions system actually behaves (see the backend
 * README "Assumptions" and app/plans.py, app/orders.py). Reviewed by a lawyer and approved for
 * publication in December 2026. When the system changes, update these terms and the version.
 * Version 7 (company bikes only, the delivery code message, the ID behind each shop) and
 * version 8 (riders employed, bike GPS, sign-ups, one copy of rider details; the same points the
 * WhatsApp assistant shows before anyone registers: backend app/bots/terms.py) have not been
 * reviewed by the lawyer yet.
 */
export const TERMS_VERSION = "Version 8 · 29 December 2026"

export type TermsSection = { id: string; title: string; body: string[] }

export const terms: TermsSection[] = [
  {
    id: "service",
    title: "1. What Menions does",
    body: [
      "Menions is a boda delivery service for businesses in Kampala, operated by Menions Hub. A merchant books a delivery on WhatsApp, the customer shares where they are, and one of our riders collects the parcel from the merchant and delivers it.",
      "Our riders are employed by Menions Hub and work on Menions electric bikes, on shifts we roster, with every bike handover and delivery recorded. We do not send riders on their own motorbikes.",
      "We only deliver. We do not sell, collect payment for, or hold money for the goods we carry. Payment for goods is agreed directly between the merchant and their customer.",
    ],
  },
  {
    id: "area",
    title: "2. Where we deliver",
    body: [
      "For now Menions delivers within Kampala's five divisions (Central, Kawempe, Makindye, Nakawa and Rubaga) and along Entebbe Road as far as Kajjansi, and not beyond it. Both the pickup location and the delivery location must be inside that area.",
      "A location just outside the area is checked by our office, which decides whether we can go and tells you before a rider is sent. Other locations outside the area, including the rest of Wakiso and Mukono districts, are declined.",
      "We plan to cover more areas over time. When we do, we will update this section and announce it on our website and WhatsApp.",
    ],
  },
  {
    id: "accounts",
    title: "3. Merchant accounts",
    body: [
      "Before a business registers, the WhatsApp assistant shows it these terms in short: how registering works, plans and deliveries, what we keep and why, who sees it, what we may do, what the shop agrees to, how long we keep it and its rights. Nothing is asked until the shop taps I agree.",
      "To use Menions a business registers on WhatsApp with its shop name, owner name, what it sells, about how many deliveries it sends a day, a pickup location, a landmark and 1 to 3 photos of what it sells. The WhatsApp number used to register is the account.",
      "The person registering also gives their identity: whether they are the owner or represent the owner, their name, their National ID number (or passport or other ID number) and a photo of that ID. Shops registered before we asked for this are asked from their WhatsApp menu. We keep it to know who is behind each shop. Only our office sees it, and we give it to the police only if a delivery is linked to a crime.",
      "We review every new shop before its first plan or free trial starts. If we approve it, the plan or trial starts from that moment. If we decline a shop that has paid, we tell you why and refund your payment in full to the Mobile Money account it came from. A shop on the free trial has paid nothing, so there is nothing to refund.",
      "You must give accurate details and keep your pickup location up to date. We may suspend an account that gives false information, misuses the service or breaks these terms.",
    ],
  },
  {
    id: "plans",
    title: "4. Plans and drops",
    body: [
      "Deliveries are paid for in advance through plans. Each plan includes a number of drops, and one drop is one delivery.",
      "Free trial: a new shop that has not bought a plan may instead take a free trial of 2 drops, once per shop. It starts when we approve the shop and ends 5 days later. Unused trial drops expire and have no cash value. Buying a plan during the trial starts that plan at once and ends the trial. We may change or withdraw the free trial for shops that have not yet taken it.",
      "Extra drops after the trial: a shop's first weekly, monthly or No-Expiry Bundle plan, bought during its free trial or within 7 days after the trial ends, comes with 3 extra drops added to that plan. They follow that plan's rules and expire with it. Daily plans do not come with extra drops. The offer applies once per shop and has no cash value.",
      "A plan starts when your payment has been received (for a new shop, once the shop has also been approved), not when you send it. Daily plans run for 24 hours from that moment, weekly plans for 7 days, and monthly plans until the same day and time the following month (or the last day of that month if it is shorter). The No-Expiry Bundle has no end date: its drops last until they are used.",
      "Drops not used before a plan ends expire and are not refunded, and they do not carry over to a new plan.",
      "Paying again for the same plan while it is running does not replace it: the new plan waits and starts when the current one ends or its drops run out. Only one renewal can wait at a time. Choosing a different plan starts it immediately, and any drops left on the old plan expire; we warn you before you pay.",
      "Thank-you drops: when a Monthly plan is renewed as a Monthly plan (early, or within 3 days of it ending), we add free drops based on the previous month's unused drops. They can be used only on the Tuesday, Thursday and Friday of the new plan's first week, are used before paid drops, and expire after the last of those days. They have no cash value.",
      "Prices are shown in Uganda shillings and include our delivery service only. We may change prices for future purchases; a plan you have already paid for keeps its price and drops.",
    ],
  },
  {
    id: "payment",
    title: "5. Payment and receipts",
    body: [
      "Plans are paid by MTN or Airtel Mobile Money to the Menions number the WhatsApp assistant gives you, using the payment reference it gives you. A payment counts once our office has confirmed it has arrived. Where we offer it, the assistant can instead send a PIN prompt to your phone through our payment provider pawaPay, and the payment counts as soon as pawaPay confirms it.",
      "Every plan purchase comes with a receipt that carries the e-receipt number (fiscal document number) issued through the Uganda Revenue Authority's EFRIS, normally within 24 hours of payment. Receipts are sent as a private link on WhatsApp and cannot be edited after they are issued; any correction is made by issuing a new receipt.",
      "Refunds are paid back to the Mobile Money account the payment came from. When a plan is refunded it ends, and its receipt is cancelled by a new receipt.",
    ],
  },
  {
    id: "bookings",
    title: "6. Bookings",
    body: [
      "Each booking uses one drop from your current plan at the moment you book it. You need an active plan with drops left to book.",
      "A booking is ready for a rider once your customer has shared their delivery location on WhatsApp. If the customer has never messaged us, we give you a link to send them so they can reach us.",
      "Only tell us that a customer agreed to get WhatsApp messages from Menions if they told you so. If they have not agreed, we do not message them first: you send them our link, and they write to us.",
      "Arrival times we share are estimates based on distance and typical boda speeds. They are not guaranteed and do not account for live traffic or weather.",
    ],
  },
  {
    id: "delivery",
    title: "7. Delivery and the delivery code",
    body: [
      "Every booking has a 4-digit delivery code. When you book, we send you a message for your customer with that code, and you must forward it to them. Where we can message your customer on WhatsApp, we send it to them too. Your customer should give the code to the rider only once the parcel is in their hands.",
      "Keep the code to yourself and your customer. If your customer does not have the code, the rider cannot complete the delivery.",
      "A delivery is complete when the rider has photographed the parcel at the customer and entered the correct code. After three wrong codes the order is locked and our office contacts the customer before it can be completed.",
      "Riders photograph each parcel at pickup and at delivery. These photos are kept as a record of the handover.",
    ],
  },
  {
    id: "cancellations",
    title: "8. Cancellations",
    body: [
      "You can cancel a booking any time before the rider picks up the parcel. The drop goes back to your plan, as long as that same plan is still running.",
      "Once a parcel has been picked up it can no longer be cancelled.",
    ],
  },
  {
    id: "failed",
    title: "9. Failed deliveries",
    body: [
      "If a rider cannot deliver (for example the customer cannot be reached, refuses the parcel, or the address is wrong), you receive a failed delivery notice. A rider can only mark a delivery as failed after confirming, with a location check-in, that they reached the delivery location, unless our office records the failure itself.",
      "The rider brings the parcel back to our office and we tell you when it is there. You can then collect it from our office, ask us to bring it back to you, or ask us to deliver it again.",
      "Our office reviews every failed delivery. If we approve it, the drop goes back to the plan it came from, as long as that plan is still running; a drop from a plan that has ended cannot be given back. If we do not approve it, the drop stays used and we tell you why.",
      "A delivery that fails while your shop is on the free trial gets its drop back straight away, without waiting for our review, as long as the trial is still running.",
      "Delivering the parcel again uses a drop only if the drop for the failed attempt was given back; otherwise it is free. You need a drop left on a running plan for a delivery that uses one.",
    ],
  },
  {
    id: "prohibited",
    title: "10. What we do not carry",
    body: [
      "We do not carry anything illegal, dangerous or hazardous, including weapons, drugs, flammable or explosive materials, live animals, cash or other items of high value that have not been agreed with us in advance.",
      "You are responsible for packing parcels securely and for describing them honestly when you book. Riders may refuse a parcel that appears unsafe or badly packed.",
    ],
  },
  {
    id: "liability",
    title: "11. Loss, damage and liability",
    body: [
      "We take reasonable care of every parcel from pickup to delivery. If a parcel is lost or damaged while in our care, contact us as soon as possible so we can investigate.",
    ],
  },
  {
    id: "privacy",
    title: "12. Your information",
    body: [
      "To run deliveries we keep: names and WhatsApp numbers of merchants, customers and riders; the ID number and ID photo of the owner or representative of each shop; pickup and delivery locations; the messages sent to our WhatsApp number; shop product photos; parcel photos; and records of every order, payment and receipt. For riders we also keep the details and photos from their application (one copy: once a rider is approved, the details move from the application to the rider's record) and their shift, check-in and bike records, including the location their phone reports when they open a check-in link. Each Menions bike also has a GPS tracker from Spiro, who supply the bikes, which records where the bike is at all times; we use it to protect the bikes and to check a bike's movements during a shift. People who sign up on this website give us their name, phone number and, for a shop, its name, what it sells and its area, so we can contact them on WhatsApp.",
      "Messages travel through WhatsApp (Meta) and our WhatsApp service provider; PIN-prompt payments go through pawaPay; the bikes' tracker records are held by Spiro. We use this information only to provide and improve the service, keep records required by law, and resolve disputes. We do not sell it.",
      "You can ask us what we hold about you, ask us to correct it, or ask us to delete it (except receipts and payment records, which the law requires us to keep), using the contact details on this site. Our privacy notice has the details, including how long we keep each kind of information.",
    ],
  },
  {
    id: "changes",
    title: "13. Changes to these terms",
    body: [
      "We may update these terms. The version and date at the top of this page show when they last changed. Continuing to use Menions after a change means you accept the updated terms.",
    ],
  },
]
