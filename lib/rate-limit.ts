import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  resetAt: number;
}

const memoryStore = new Map<string, number[]>();

let upstashLimiter: Ratelimit | null = null;

function getUpstashLimiter(): Ratelimit | null {
  if (upstashLimiter) return upstashLimiter;
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return null;

  const redis = new Redis({ url, token });
  upstashLimiter = new Ratelimit({
    redis,
    limiter: Ratelimit.slidingWindow(5, "10 m"),
    analytics: false,
    prefix: "robobuddy:ratelimit",
  });
  return upstashLimiter;
}

/**
 * Limits public form submissions per IP/identifier.
 * Uses Upstash Redis when configured, falling back to an in-memory sliding window.
 */
export async function checkRateLimit(
  identifier: string,
  maxRequests = 5,
  windowMs = 10 * 60 * 1000
): Promise<RateLimitResult> {
  const limiter = getUpstashLimiter();
  if (limiter) {
    try {
      const res = await limiter.limit(identifier);
      return {
        allowed: res.success,
        remaining: res.remaining,
        resetAt: res.reset,
      };
    } catch (error) {
      console.warn("Upstash rate limit error, falling back to memory:", error);
    }
  }

  const now = Date.now();
  const windowStart = now - windowMs;
  const timestamps = (memoryStore.get(identifier) ?? []).filter(
    (t) => t > windowStart
  );

  if (timestamps.length >= maxRequests) {
    const oldest = timestamps[0] ?? now;
    memoryStore.set(identifier, timestamps);
    return {
      allowed: false,
      remaining: 0,
      resetAt: oldest + windowMs,
    };
  }

  timestamps.push(now);
  memoryStore.set(identifier, timestamps);
  return {
    allowed: true,
    remaining: Math.max(0, maxRequests - timestamps.length),
    resetAt: now + windowMs,
  };
}

export function clearMemoryRateLimits() {
  memoryStore.clear();
}
