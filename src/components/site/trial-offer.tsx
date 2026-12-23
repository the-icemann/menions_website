import { SparklesIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import { WhatsAppCta } from "./whatsapp-cta"

/** The free trial (backend: plans.TRIAL): 2 drops within 5 days of approval, once per shop, nothing to pay.
 *  Then 3 extra drops on a first Weekly, Monthly or Bundle plan bought within 7 days (plans.TRIAL_EXTRA_*). */
export const TRIAL = { drops: 2, days: 5, extra: 3, extraDays: 7 }

export function TrialOffer({ className }: { className?: string }) {
  return (
    <div data-reveal className={cn("flex flex-col items-start justify-between gap-5 rounded-3xl border border-gold/40 bg-gold-soft p-6 sm:flex-row sm:items-center sm:p-7", className)}>
      <div className="flex items-start gap-4">
        <span className="grid size-11 shrink-0 place-items-center rounded-xl gold-metal bg-gold text-[oklch(0.2_0.06_268)]">
          <SparklesIcon className="size-5" />
        </span>
        <div className="flex flex-col gap-1">
          <h3 className="text-xl font-bold">New shop? Try {TRIAL.drops} deliveries free.</h3>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Use them within {TRIAL.days} days of approval, then get {TRIAL.extra} extra deliveries on your first weekly, monthly or bundle plan.
            Nothing to pay, once per shop. Tap Try free when the assistant shows you the plans.
          </p>
        </div>
      </div>
      <WhatsAppCta size="default" className="shrink-0" message="Hi Menions, I'd like to try the free trial for my shop.">
        Start the free trial
      </WhatsAppCta>
    </div>
  )
}
