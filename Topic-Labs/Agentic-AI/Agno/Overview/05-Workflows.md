---
title: Agno Workflows
permalink: /Topic-Labs/Agentic-AI/Agno/Overview/05-Workflows/
parent: /Topic-Labs/Agentic-AI/Agno/Overview/
---
# Agno Workflows

## Concepts

Workflows make execution order explicit and more controllable. Use workflow steps for regulated, replayable business processes.

## Example

```text
Receive request
  -> validate workspace
  -> retrieve evidence
  -> reviewer gate
  -> approval gate
  -> execute read-only/write action
  -> audit result
```

## Acceptance checks

- Steps execute in the documented order.
- Evidence gates can stop execution.
- Approval state is recorded.
- A replay cannot perform a duplicate write.

## References

- [Agno workflow concepts](https://docs.agno.com/features/workflows)
- [Agno human-in-the-loop](https://docs.agno.com/features/human-in-the-loop)
- [Video search](https://www.youtube.com/results?search_query=Agno+deterministic+workflow+tutorial)
