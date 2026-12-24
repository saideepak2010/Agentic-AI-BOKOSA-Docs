// Java 25 — Minimal Circuit Breaker (use Resilience4j in prod)
import java.time.Duration;
import java.time.Instant;
import java.util.function.Supplier;

public final class SimpleCircuitBreaker {
    private final int failureThreshold;
    private final Duration openDuration;
    private int failures = 0;
    private Instant openUntil = Instant.MIN;

    public SimpleCircuitBreaker(int failureThreshold, Duration openDuration) {
        this.failureThreshold = failureThreshold;
        this.openDuration = openDuration;
    }

    public synchronized <T> T execute(Supplier<T> action) {
        if (Instant.now().isBefore(openUntil)) {
            throw new IllegalStateException("Circuit OPEN — failing fast");
        }
        try {
            T result = action.get();
            failures = 0;
            openUntil = Instant.MIN;
            return result;
        } catch (RuntimeException ex) {
            if (++failures >= failureThreshold) {
                openUntil = Instant.now().plus(openDuration);
            }
            throw ex;
        }
    }
}
