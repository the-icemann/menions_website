// Vercel serverless function: the Get started form posts here, and we pass the sign-up on to the
// Menions backend with the shared secret. Running it on Vercel keeps the secret off the page, and
// it reaches the backend even from networks (like MTN's) that can't look up Railway's address.
//
// Vercel environment variables:
//   SIGNUP_SECRET    the same value as SIGNUP_SECRET in Railway
//   MENIONS_API_URL  optional, default https://api.menions.com

const API = (process.env.MENIONS_API_URL || "https://api.menions.com").replace(/\/+$/, "")
const FIELDS = ["kind", "name", "phone", "shop_name", "sells", "area", "agreed"]

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST")
    return res.status(405).json({ status: "error", error: "method" })
  }
  const secret = (process.env.SIGNUP_SECRET || "").trim()
  if (!secret) return res.status(503).json({ status: "error", error: "not_configured" })

  let body = req.body
  if (typeof body === "string") {
    try {
      body = JSON.parse(body)
    } catch {
      return res.status(400).json({ status: "error", error: "json" })
    }
  }
  if (!body || typeof body !== "object") return res.status(400).json({ status: "error", error: "json" })
  const payload = Object.fromEntries(FIELDS.filter((k) => k in body).map((k) => [k, body[k]]))

  try {
    const upstream = await fetch(`${API}/signups`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-Signup-Secret": secret },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(15000),
    })
    const answer = await upstream.json().catch(() => ({ status: "error" }))
    // Validation errors pass through (the form shows them); anything else is a plain failure.
    const status = upstream.ok ? 200 : upstream.status === 422 ? 422 : 502
    return res.status(status).json(upstream.ok || status === 422 ? answer : { status: "error", error: "upstream" })
  } catch {
    return res.status(502).json({ status: "error", error: "unreachable" })
  }
}
