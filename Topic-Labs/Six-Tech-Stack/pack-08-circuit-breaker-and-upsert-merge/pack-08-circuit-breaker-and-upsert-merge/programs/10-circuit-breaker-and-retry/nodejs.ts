// Node.js / TypeScript — Minimal Circuit Breaker
export class SimpleCircuitBreaker {
  private failures = 0;
  private openUntil = 0;

  constructor(private readonly failureThreshold = 3, private readonly openMs = 10_000) {}

  async execute<T>(fn: () => Promise<T>): Promise<T> {
    if (Date.now() < this.openUntil) {
      throw new Error("Circuit OPEN — failing fast");
    }
    try {
      const result = await fn();
      this.failures = 0;
      this.openUntil = 0;
      return result;
    } catch (err) {
      if (++this.failures >= this.failureThreshold) {
        this.openUntil = Date.now() + this.openMs;
      }
      throw err;
    }
  }
}
