# Python 3.12+ — Thread-Safe Token Bucket Rate Limiter
import threading, time

class TokenBucketLimiter:
    def __init__(self, capacity: float, refill_per_second: float) -> None:
        self.capacity = capacity
        self.refill_per_second = refill_per_second
        self.tokens = capacity
        self.last_ts = time.monotonic()
        self._lock = threading.Lock()

    def try_consume(self, cost: float = 1.0) -> bool:
        with self._lock:
            now = time.monotonic()
            elapsed = max(0.0, now - self.last_ts)
            self.last_ts = now
            self.tokens = min(self.capacity, self.tokens + elapsed * self.refill_per_second)
            if self.tokens < cost:
                return False
            self.tokens -= cost
            return True
