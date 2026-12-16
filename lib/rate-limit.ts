/**
 * Per-IP fixed-window rate limit for the contact endpoint.
 * In-memory: effective per server instance. On serverless hosts with many instances,
 * swap for a shared store (e.g. Upstash Redis) — the interface stays the same.
 */
type Bucket = { count: number; reset: number };
const buckets = new Map<string, Bucket>();

export function rateLimit(key: string, limit = 5, windowMs = 10 * 60_000, now = Date.now()) {
  const b = buckets.get(key);
  if (!b || b.reset <= now) {
    buckets.set(key, { count: 1, reset: now + windowMs });
    if (buckets.size > 5000) for (const [k, v] of buckets) if (v.reset <= now) buckets.delete(k);
    return { ok: true, remaining: limit - 1, retryAfter: 0 };
  }
  if (b.count >= limit) return { ok: false, remaining: 0, retryAfter: Math.ceil((b.reset - now) / 1000) };
  b.count++;
  return { ok: true, remaining: limit - b.count, retryAfter: 0 };
}

export function _resetRateLimit() {
  buckets.clear();
}
