import { QueryClient } from "@tanstack/react-query"
import { createRootRouteWithContext, createRoute, createRouter } from "@tanstack/react-router"
import { plansQuery, type Period } from "@/content/plans"
import { RootLayout, NotFound } from "@/routes/root"
import { HomePage } from "@/routes/home"
import { HowItWorksPage } from "@/routes/how-it-works"
import { PricingPage } from "@/routes/pricing"
import { TermsPage } from "@/routes/terms"
import { ContactPage, TOPICS, type Topic } from "@/routes/contact"
import { JobsPage } from "@/routes/jobs"

export const queryClient = new QueryClient()

const rootRoute = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  component: RootLayout,
  notFoundComponent: NotFound,
})

const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  loader: ({ context }) => context.queryClient.ensureQueryData(plansQuery),
  component: HomePage,
})

const howRoute = createRoute({ getParentRoute: () => rootRoute, path: "/how-it-works", component: HowItWorksPage })

const PERIODS: Period[] = ["day", "week", "month", "none"]
const pricingRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/pricing",
  validateSearch: (search: Record<string, unknown>): { period?: Period } => {
    const p = search.period as Period
    return PERIODS.includes(p) ? { period: p } : {}
  },
  loader: ({ context }) => context.queryClient.ensureQueryData(plansQuery),
  component: PricingPage,
})

const jobsRoute = createRoute({ getParentRoute: () => rootRoute, path: "/jobs", component: JobsPage })

const termsRoute = createRoute({ getParentRoute: () => rootRoute, path: "/terms", component: TermsPage })

const contactRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/contact",
  validateSearch: (search: Record<string, unknown>): { topic?: Topic } => {
    const t = search.topic as Topic
    return TOPICS.some((x) => x.id === t) ? { topic: t } : {}
  },
  component: ContactPage,
})

const routeTree = rootRoute.addChildren([homeRoute, howRoute, pricingRoute, jobsRoute, termsRoute, contactRoute])

export const router = createRouter({
  routeTree,
  context: { queryClient },
  defaultPreload: "intent",
  defaultPreloadStaleTime: 0,
  scrollRestoration: true,
})


declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router
  }
}
