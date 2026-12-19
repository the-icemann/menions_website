# Menions website

The public site for Menions: what we do, how it works, plans, rider jobs, terms and contact.

Stack: Vite + React 19 + TypeScript, Tailwind CSS v4, shadcn/ui (new-york, in `src/components/ui`),
TanStack Router (routes, typed search params) and TanStack Query (plan data), GSAP + ScrollTrigger
+ MotionPath for animation.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-checks, then builds to dist/
npm run preview    # serves dist/ on http://localhost:4173
```

`dist/` is a static site: any static host works (Cloudflare Pages, Netlify, Vercel, Nginx).
Because routing happens in the browser, the host must send `index.html` for unknown paths
(SPA fallback), or `/pricing` will 404 on refresh.

## Before going live

1. **Contact details**: `src/content/site.ts`. WhatsApp number, phone, email and office hours are
   `null` and show as "Coming soon" until filled in. Once `whatsappNumber` is set, every
   "Start on WhatsApp" button opens a chat and the contact form sends straight to WhatsApp.
   `momoPayNumber` is where shops send plan payments (MOMO_PAY_NUMBER in the backend); when pawaPay
   PIN prompts go live, update the payment wording in `src/content/faq.ts` and `src/routes/how-it-works.tsx`.
2. **Terms**: `src/content/terms.ts`, written from how the backend behaves and approved by a lawyer
   (December 2026). When the system changes, update the terms, bump `TERMS_VERSION` and have the
   changes reviewed again.
3. **Prices**: `public/data/plans.json` mirrors `app/plans.py` in the backend. Change both together,
   or later point `plansQuery` in `src/content/plans.ts` at a backend endpoint.

## Where things are

| Path | What |
| --- | --- |
| `src/router.tsx` | All routes, loaders and search-param validation (`/pricing?period=week`, `/contact?topic=rider`) |
| `src/routes/` | One file per page. `jobs.tsx` (rider applications, shifts and bikes) mirrors the backend's rider flow: keep them in step |
| `src/components/site/` | Header, footer, animated phone demo, scroll-driven route map, plan cards, plan finder |
| `src/lib/gsap.ts` | GSAP plugin registration. Every animation is wrapped in `gsap.matchMedia` and skipped for visitors who prefer reduced motion |
| `src/index.css` | Brand tokens (light and dark themes) and Tailwind theme |

## Sign-ups while on the sandbox channel

`site.channel` in `src/content/site.ts`: while `active` is true, every "Start on WhatsApp" button opens
`/get-started`, a banner shows the channel number (+56 9 2040 3095, saved as "Menions services"), and
the form posts to `api/signup.js`, a Vercel serverless function that forwards it to the backend's
`/signups` with the shared secret. Set in Vercel → Settings → Environment Variables:

| Variable | Value |
| --- | --- |
| `SIGNUP_SECRET` | the same long random string as `SIGNUP_SECRET` in Railway |
| `MENIONS_API_URL` | optional; default `https://api.menions.com` |

When Meta verifies our number, set `channel.active` to false: the buttons open chats with
`whatsappNumber` again (and set `WHATSAPP_SANDBOX=false` in Railway).
