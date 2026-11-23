/**
 * Terms of service. Written from how the Men-Ions system actually behaves (see the backend
 * README "Assumptions" and app/plans.py, app/orders.py). DRAFT: have a lawyer review it
 * before publishing, especially "Liability" and "Prohibited items".
 */
export const TERMS_VERSION = "Draft 1 · 23 November 2026"

export type TermsSection = { id: string; title: string; body: string[] }

export const terms: TermsSection[] = [
  {
    id: "service",
    title: "1. What Men-Ions does",
    body: [
      "Men-Ions is a boda delivery service for businesses in Kampala. A merchant books a delivery on WhatsApp, the customer shares where they are, and one of our riders collects the parcel from the merchant and delivers it.",
      "We only deliver. We do not sell, collect payment for, or hold money for the goods we carry. Payment for goods is agreed directly between the merchant and their customer.",
    ],
  },
  {
    id: "accounts",
    title: "2. Merchant accounts",
    body: [
      "To use Men-Ions a business registers on WhatsApp with its shop name, owner name, what it sells, a pickup location and a landmark. The WhatsApp number used to register is the account.",
      "You must give accurate details and keep your pickup location up to date. We may suspend an account that gives false information, misuses the service or breaks these terms.",
    ],
  },
  {
    id: "plans",
    title: "3. Plans and drops",
    body: [
      "Deliveries are paid for in advance through plans. Each plan includes a number of drops, and one drop is one delivery.",
      "A plan starts when we confirm your payment, not when you send it. Daily plans run for 24 hours from that moment, weekly plans for 7 days, and monthly plans until the same day and time the following month (or the last day of that month if it is shorter).",
      "Drops not used before a plan ends expire and are not refunded. Buying a new plan while one is running replaces it, and any drops left on the old plan expire.",
      "Prices are shown in Uganda shillings and include our delivery service only. We may change prices for future purchases; a plan you have already paid for keeps its price and drops.",
    ],
  },
  {
    id: "payment",
    title: "4. Payment and receipts",
    body: [
      "Plans are paid by Mobile Money using the payment reference the WhatsApp assistant gives you. Your plan starts once we have confirmed the payment.",
      "Every plan purchase comes with a receipt that carries the EFRIS fiscal document number issued through the Uganda Revenue Authority. Receipts are sent as a private link on WhatsApp and cannot be edited after they are issued; any correction is made by issuing a new receipt.",
    ],
  },
  {
    id: "bookings",
    title: "5. Bookings",
    body: [
      "Each booking uses one drop from your current plan at the moment you book it. You need an active plan with drops left to book.",
      "A booking is ready for a rider once your customer has shared their delivery location on WhatsApp. If the customer has never messaged us, we give you a link to send them so they can reach us.",
      "Arrival times we share are estimates based on distance and typical boda speeds. They are not guaranteed and do not account for live traffic or weather.",
    ],
  },
  {
    id: "delivery",
    title: "6. Delivery and the delivery code",
    body: [
      "When a rider picks up a parcel, your customer receives a 4-digit delivery code. They should give it to the rider only once the parcel is in their hands.",
      "A delivery is complete when the rider has photographed the parcel at the customer and entered the correct code. After three wrong codes the order is locked and our office contacts the customer before it can be completed.",
      "Riders photograph each parcel at pickup and at delivery. These photos are kept as a record of the handover.",
    ],
  },
  {
    id: "cancellations",
    title: "7. Cancellations",
    body: [
      "You can cancel a booking any time before the rider picks up the parcel. The drop goes back to your plan, as long as that same plan is still running.",
      "Once a parcel has been picked up it can no longer be cancelled.",
    ],
  },
  {
    id: "failed",
    title: "8. Failed deliveries",
    body: [
      "If a rider cannot deliver (for example the customer cannot be reached, refuses the parcel, or the address is wrong), you receive a failed delivery notice. The drop for that booking stays used.",
      "Our office can reschedule a failed delivery. Rescheduling does not use another drop.",
    ],
  },
  {
    id: "prohibited",
    title: "9. What we do not carry",
    body: [
      "We do not carry anything illegal, dangerous or hazardous, including weapons, drugs, flammable or explosive materials, live animals, cash or other items of high value that have not been agreed with us in advance.",
      "You are responsible for packing parcels securely and for describing them honestly when you book. Riders may refuse a parcel that appears unsafe or badly packed.",
    ],
  },
  {
    id: "liability",
    title: "10. Loss, damage and liability",
    body: [
      "We take reasonable care of every parcel from pickup to delivery. If a parcel is lost or damaged while in our care, contact us as soon as possible so we can investigate.",
      "To be completed with legal advice: the limits of our liability for loss, damage or delay, and how claims are made and settled.",
    ],
  },
  {
    id: "privacy",
    title: "11. Your information",
    body: [
      "To run deliveries we keep: names and WhatsApp numbers of merchants, customers and riders; pickup and delivery locations; the messages sent to our WhatsApp number; parcel photos; and records of every order and receipt.",
      "Messages travel through WhatsApp (Meta) and our WhatsApp service provider. We use this information only to provide and improve the service, keep records required by law, and resolve disputes. We do not sell it.",
      "You can ask us what we hold about you, or ask us to correct it, using the contact details on this site.",
    ],
  },
  {
    id: "changes",
    title: "12. Changes to these terms",
    body: [
      "We may update these terms. The version and date at the top of this page show when they last changed. Continuing to use Men-Ions after a change means you accept the updated terms.",
    ],
  },
]
