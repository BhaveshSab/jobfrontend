import { hashIp } from "@/lib/security";
import { serverConfig } from "@/config/server";

type Bucket = { count: number; resetAt: number };
const globalForRateLimit = globalThis as unknown as { jobautomationRateBuckets?: Map<string, Bucket> };
const buckets = globalForRateLimit.jobautomationRateBuckets || new Map<string, Bucket>();
globalForRateLimit.jobautomationRateBuckets = buckets;

export function clientIpHash(req: Request) {
  const forwarded = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  const ip = forwarded || req.headers.get("x-real-ip") || "local";
  return hashIp(ip, serverConfig.ipHashSalt);
}

export function rateLimit(key: string, limit = 8, windowMs = 60_000) {
  const now = Date.now();
  const bucket = buckets.get(key);
  if (!bucket || bucket.resetAt <= now) {
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    return { allowed: true, remaining: limit - 1, retryAfter: Math.ceil(windowMs / 1000) };
  }
  bucket.count += 1;
  if (bucket.count > limit) {
    return { allowed: false, remaining: 0, retryAfter: Math.max(1, Math.ceil((bucket.resetAt - now) / 1000)) };
  }
  return { allowed: true, remaining: limit - bucket.count, retryAfter: 0 };
}

export function rateLimitResponse(retryAfter: number) {
  return Response.json(
    { error: "Too many requests. Please wait a moment and try again." },
    { status: 429, headers: { "Retry-After": String(retryAfter), "Cache-Control": "no-store" } },
  );
}
