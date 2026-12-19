import { StarIcon, UsersRoundIcon } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { expires, type Plan, PERIOD_LABEL, perDrop } from "@/content/plans"
import { cn, ugx } from "@/lib/utils"
import { AnimatedNumber } from "./animated-number"
import { WhatsAppCta } from "./whatsapp-cta"

export function PlanCard({ plan, featured, className }: { plan: Plan; featured?: boolean; className?: string }) {
  const period = PERIOD_LABEL[plan.period]
  return (
    <article
      data-plan
      className={cn(
        "group relative flex flex-col gap-5 rounded-3xl border bg-card p-6 transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-7",
        className,
        featured && "border-transparent bg-ink text-white shadow-xl ring-2 ring-gold dark:bg-ink-2"
      )}
    >
      {featured && (
        <Badge variant="gold" className="absolute -top-3 left-6">
          <StarIcon className="fill-current" /> Best value
        </Badge>
      )}
      <div className="flex items-start justify-between gap-3">
        <h3 className="min-w-0 text-2xl font-extrabold">{plan.name}</h3>
        {plan.priorityRiders && (
          <span title="Your preferred riders get your job offers first" className={cn("flex items-center gap-1 rounded-full px-2 py-1 text-[11px] font-semibold", featured ? "bg-white/10" : "bg-muted text-muted-foreground")}>
            <UsersRoundIcon className="size-3.5" /> Priority riders
          </span>
        )}
      </div>
      <div className="flex flex-wrap items-end gap-x-1.5 gap-y-1">
        <span className="text-sm font-semibold opacity-70">UGX</span>
        <AnimatedNumber value={plan.price} className="tabular font-display text-[2.6rem] font-extrabold leading-none min-[400px]:text-5xl" />
        <span className="pb-1 text-sm opacity-70">{expires(plan) ? `/ ${period.per}` : "one payment"}</span>
      </div>
      <dl className={cn("grid grid-cols-2 gap-3 rounded-2xl p-4 text-sm", featured ? "bg-white/8" : "bg-muted")}>
        <div className="flex flex-col gap-0.5">
          <dt className="opacity-70">Deliveries</dt>
          <dd className="tabular font-display text-2xl font-bold">{plan.drops}</dd>
        </div>
        <div className="flex flex-col gap-0.5">
          <dt className="opacity-70">Per delivery</dt>
          <dd className="tabular font-display text-2xl font-bold">{ugx(perDrop(plan)).replace("UGX ", "")}</dd>
        </div>
      </dl>
      <p className={cn("text-sm", featured ? "text-white/70" : "text-muted-foreground")}>
        {expires(plan) ? <>Runs {period.length}. Unused drops expire when the plan ends.</> : <>Never expires: use the drops at your own pace, {period.length}.</>}
      </p>
      <WhatsAppCta
        size="default"
        variant={featured ? "gold" : "outline"}
        className="mt-auto w-full"
        message={`Hi Menions, I'd like the ${plan.name} plan (${ugx(plan.price)} for ${plan.drops} deliveries).`}
      >
        Choose {plan.name}
      </WhatsAppCta>
    </article>
  )
}
