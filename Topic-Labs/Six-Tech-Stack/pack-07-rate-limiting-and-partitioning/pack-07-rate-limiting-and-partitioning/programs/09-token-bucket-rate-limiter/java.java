// Java 25 — Thread-Safe Token Bucket Rate Limiter
public final class TokenBucketLimiter {
    private final double capacity;
    private final double refillPerSecond;
    private double tokens;
    private long lastNanos;

    public TokenBucketLimiter(double capacity, double refillPerSecond) {
        this.capacity = capacity;
        this.refillPerSecond = refillPerSecond;
        this.tokens = capacity;
        this.lastNanos = System.nanoTime();
    }

    public synchronized boolean tryConsume(double cost) {
        long now = System.nanoTime();
        double elapsedSec = Math.max(0.0, (now - lastNanos) / 1_000_000_000.0);
        lastNanos = now;
        tokens = Math.min(capacity, tokens + elapsedSec * refillPerSecond);
        if (tokens < cost) return false;
        tokens -= cost;
        return true;
    }
}
