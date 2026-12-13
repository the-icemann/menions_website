import { queryOptions, useQuery } from "@tanstack/react-query"

export type Period = "day" | "week" | "month" | "none"

export type Plan = {
  key: string
  name: string
  period: Period
  price: number
  drops: number
  priorityRiders?: boolean
}

export type PlanCatalogue = {
  currency: string
  updated: string
  plans: Plan[]
  recommended: Record<"1-2" | "3-5" | "6+", string>
}

export const PERIOD_LABEL: Record<Period, { tab: string; length: string; per: string }> = {
  day: { tab: "Daily", length: "24 hours from approval", per: "day" },
  week: { tab: "Weekly", length: "7 days from approval", per: "week" },
  month: { tab: "Monthly", length: "1 calendar month from approval", per: "month" },
  none: { tab: "Bundle", length: "until every drop is used", per: "bundle" },
}

/** True for plans that run out of time (everything except the No-Expiry Bundle). */
export const expires = (p: { period: Period }) => p.period !== "none"

// Plans are served as data so they can later come straight from the backend API.
export const plansQuery = queryOptions({
  queryKey: ["plans"],
  queryFn: async (): Promise<PlanCatalogue> => {
    const res = await fetch("/data/plans.json")
    if (!res.ok) throw new Error(`Could not load plans (HTTP ${res.status})`)
    return res.json()
  },
  staleTime: 5 * 60_000,
})

export const usePlans = () => useQuery(plansQuery)

export const perDrop = (p: Plan) => p.price / p.drops

/** Same bands the WhatsApp onboarding uses (app/plans.py RECOMMENDED_PLAN). */
export function volumeBand(perDay: number): "1-2" | "3-5" | "6+" {
  if (perDay <= 2) return "1-2"
  if (perDay <= 5) return "3-5"
  return "6+"
}

/** Length of a plan in days, for the plan finder. The bundle has no end; a month stands in. */
export const periodDays = (p: Period) => (p === "day" ? 1 : p === "week" ? 7 : 30)
