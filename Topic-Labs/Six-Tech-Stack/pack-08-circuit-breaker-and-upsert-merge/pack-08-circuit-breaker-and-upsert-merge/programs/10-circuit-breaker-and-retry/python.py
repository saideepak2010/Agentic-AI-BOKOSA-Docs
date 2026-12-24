# Python 3.12+ — Minimal Circuit Breaker + Exponential Backoff
import time
from typing import Callable, TypeVar

T = TypeVar("T")

class SimpleCircuitBreaker:
    def __init__(self, failure_threshold: int = 3, open_seconds: float = 10.0) -> None:
        self.failure_threshold = failure_threshold
        self.open_seconds = open_seconds
        self.failures = 0
        self.open_until = 0.0

    def execute(self, fn: Callable[[], T]) -> T:
        if time.monotonic() < self.open_until:
            raise RuntimeError("Circuit OPEN — failing fast")
        try:
            result = fn()
            self.failures = 0
            self.open_until = 0.0
            return result
        except Exception:
            self.failures += 1
            if self.failures >= self.failure_threshold:
                self.open_until = time.monotonic() + self.open_seconds
            raise
