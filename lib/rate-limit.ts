import { LRUCache } from 'lru-cache';

interface RateLimitEntry {
  count: number;
  resetAt: number;
}

interface RateLimitResult {
  allowed: boolean;
  limit: number;
  remaining: number;
  reset: number;
  retryAfter: number;
}

const WINDOW_MS = 60_000;
const MAX_REQUESTS = 30;

const store = new LRUCache<string, RateLimitEntry>({
  max: 10_000,
  ttl: WINDOW_MS,
});

export function checkRateLimit(key: string): RateLimitResult {
  const now = Date.now();
  let entry = store.get(key);

  if (!entry) {
    entry = { count: 0, resetAt: now + WINDOW_MS };
    store.set(key, entry);
  }

  entry.count += 1;

  return {
    allowed: entry.count <= MAX_REQUESTS,
    limit: MAX_REQUESTS,
    remaining: Math.max(0, MAX_REQUESTS - entry.count),
    reset: Math.ceil(entry.resetAt / 1000),
    retryAfter: Math.max(1, Math.ceil((entry.resetAt - now) / 1000)),
  };
}
