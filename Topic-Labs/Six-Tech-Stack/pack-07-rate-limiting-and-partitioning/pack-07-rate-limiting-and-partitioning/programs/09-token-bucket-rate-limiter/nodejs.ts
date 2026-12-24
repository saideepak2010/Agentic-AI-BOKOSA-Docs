// Node.js / TypeScript — Token Bucket Rate Limiter
export class TokenBucketLimiter {
  private tokens: number;
  private lastMs: number;

  constructor(private readonly capacity: number, private readonly refillPerSecond: number) {
    this.tokens = capacity;
    this.lastMs = Date.now();
  }

  tryConsume(cost = 1): boolean {
    const now = Date.now();
    const elapsedSec = Math.max(0, (now - this.lastMs) / 1000);
    this.lastMs = now;
    this.tokens = Math.min(this.capacity, this.tokens + elapsedSec * this.refillPerSecond);
    if (this.tokens < cost) return false;
    this.tokens -= cost;
    return true;
  }
}
