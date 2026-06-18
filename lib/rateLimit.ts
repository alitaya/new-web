// In-memory rate limiter — suitable for single-instance dev/staging.
// Replace with Redis-backed solution (e.g. upstash/ratelimit) for multi-instance prod.

interface RateLimitEntry {
  count: number
  resetAt: number
}

const store = new Map<string, RateLimitEntry>()

// Prune expired entries every 10 minutes to avoid memory leak
setInterval(() => {
  const now = Date.now()
  for (const [key, entry] of Array.from(store.entries())) {
    if (entry.resetAt < now) store.delete(key)
  }
}, 10 * 60 * 1000)

interface RateLimitOptions {
  windowMs: number  // milliseconds
  max: number       // max requests per window
}

interface RateLimitResult {
  allowed: boolean
  remaining: number
  resetAt: number
}

export function rateLimit(
  identifier: string,
  { windowMs, max }: RateLimitOptions,
): RateLimitResult {
  const now = Date.now()
  const existing = store.get(identifier)

  if (!existing || existing.resetAt < now) {
    const entry: RateLimitEntry = { count: 1, resetAt: now + windowMs }
    store.set(identifier, entry)
    return { allowed: true, remaining: max - 1, resetAt: entry.resetAt }
  }

  existing.count++
  const allowed = existing.count <= max
  return { allowed, remaining: Math.max(0, max - existing.count), resetAt: existing.resetAt }
}

// Helpers for common limits
export const consultationLimit = (ip: string) =>
  rateLimit(`consultation:${ip}`, { windowMs: 60 * 60 * 1000, max: 5 })   // 5/hr

export const contactLimit = (ip: string) =>
  rateLimit(`contact:${ip}`, { windowMs: 60 * 60 * 1000, max: 10 })        // 10/hr
