---
title: Agno Human-in-the-Loop
permalink: /Topic-Labs/Agentic-AI/Agno/Overview/06-Human-in-the-Loop/
parent: /Topic-Labs/Agentic-AI/Agno/Overview/
---
# Agno Human-in-the-Loop

## Concepts

Pause a run before sensitive operations. Store the original run/session/component, requested tool arguments, approver role and final decision.

## Example

```python
approval = {
    "run_id": "run-123",
    "session_id": "session-456",
    "workspace_id": "workspace-789",
    "tool": "send_customer_email",
    "arguments_hash": "sha256:example",
    "status": "pending",
}

if approval["status"] != "approved":
    raise PermissionError("Sensitive action is not approved")
```

## Acceptance checks

- Continue only the original run.
- Re-check approver role after pause.
- Re-read external state before mutation.
- Replay does not execute twice.

## References

- [Agno human-in-the-loop](https://docs.agno.com/features/human-in-the-loop)
- [Agno MCP paused runs](https://docs.agno.com/features/mcp-server)
- [Video search](https://www.youtube.com/results?search_query=Agno+human+approval+tutorial)
