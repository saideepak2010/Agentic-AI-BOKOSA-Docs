---
title: Async Python and Timeout Handling
permalink: /Topic-Labs/Python/02-Async-Python-and-Timeouts/
parent: /Topic-Labs/Python/
---
# Async Python and Timeout Handling

## Concepts

Use `asyncio` for network, model, database and MCP waits. Every external call needs a timeout and cancellation-safe cleanup.

## Example

```python
import asyncio

async def provider_call(prompt: str) -> str:
    await asyncio.sleep(0.05)
    return f"Response for {prompt[:20]}"

async def answer(prompt: str) -> str:
    try:
        return await asyncio.wait_for(provider_call(prompt), timeout=2.0)
    except TimeoutError:
        return "The model timed out. Retry with a smaller request."

print(asyncio.run(answer("Hello")))
```

## Try it

```powershell
.\.venv\Scripts\python.exe async_demo.py
```

## Acceptance checks

- Timeout is enforced.
- Cancellation is handled.
- No credential or prompt is logged.
- Retry only applies to safe operations.

## References

- [Python asyncio](https://docs.python.org/3/library/asyncio.html)
- [FastAPI async](https://fastapi.tiangolo.com/async/)
- [Video search](https://www.youtube.com/results?search_query=python+asyncio+timeout+tutorial)
