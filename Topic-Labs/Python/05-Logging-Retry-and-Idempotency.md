---
title: Logging, Retry and Idempotency
permalink: /Topic-Labs/Python/05-Logging-Retry-and-Idempotency/
parent: /Topic-Labs/Python/
---
# Logging, Retry and Idempotency

## Concepts

Log structured events, not secrets or raw prompts. Retry transient failures only. Mutations need an idempotency key and replay-safe audit behavior.

## Example

```python
import logging
import time

logging.basicConfig(level="INFO", format="%(levelname)s %(message)s")


def retry_read(operation, attempts=3):
    for attempt in range(1, attempts + 1):
        try:
            return operation()
        except TimeoutError:
            logging.info("retry_attempt=%d", attempt)
            if attempt == attempts:
                raise
            time.sleep(0.1)


def write_once(idempotency_key: str, operation):
    # Store key before the external mutation in a real system.
    return operation(idempotency_key)
```

## Acceptance checks

- Secrets and PII are absent from logs.
- Read retries are bounded.
- Write retries require idempotency.
- Replayed requests produce one external effect.

## References

- [Python logging](https://docs.python.org/3/library/logging.html)
- [Timeouts and retries](https://fastapi.tiangolo.com/advanced/)
- [Video search](https://www.youtube.com/results?search_query=python+retry+idempotency+logging+tutorial)
