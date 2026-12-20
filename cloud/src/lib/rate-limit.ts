/**
 * Simple in-memory rate limiter.
 *
 * NOT FOR PRODUCTION AT SCALE: this is a per-process Map and will not share
 * state across server instances, and it leaks memory until process restart.
 * For multi-instance production deploy on a real limiter (Upstash Redis,
 * Cloudflare Turnstile, edge KV, etc).
 *
 * Usage:
 *   const limited = checkRateLimit(`ingest:${ip}`, 30, 60_000);
 *   if (limited) return new Response("Too Many Requests", { status: 429 });
 */

interface Bucket {
  count: number;
  resetAt: number;
}

const buckets = new Map<string, Bucket>();

// Prune expired entries opportunistically to keep the map small.
function pruneIfNeeded(): void {
  if (buckets.size < 1024) return;
  const now = Date.now();
  Array.from(buckets.entries()).forEach(([key, bucket]) => {
    if (bucket.resetAt <= now) buckets.delete(key);
  });
}

export function checkRateLimit(
  key: string,
  maxRequests: number,
  windowMs: number
): boolean {
  const now = Date.now();
  const existing = buckets.get(key);

  if (!existing || existing.resetAt <= now) {
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    pruneIfNeeded();
    return false; // not limited
  }

  existing.count += 1;
  if (existing.count > maxRequests) return true; // limited
  return false;
}

/**
 * Best-effort client IP extraction from common proxy headers.
 * Falls back to a constant bucket key when none are present.
 */
export function getClientIp(request: Request): string {
  const xff = request.headers.get("x-forwarded-for");
  if (xff) {
    // first entry is the original client
    return xff.split(",")[0].trim();
  }
  const real = request.headers.get("x-real-ip");
  if (real) return real.trim();
  return "unknown";
}

