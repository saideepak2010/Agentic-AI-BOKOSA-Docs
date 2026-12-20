---
title: A2A Streaming and Events
permalink: /Topic-Labs/Agentic-AI/LangGraph/Normal-Agent/A2A/03-Streaming-and-Events/
parent: /Topic-Labs/Agentic-AI/LangGraph/Normal-Agent/A2A/
---
# A2A Streaming and Events

## Concepts

Streaming delivers task updates incrementally. Clients must distinguish status events, artifact updates and terminal events.

## Try it

1. Submit a task.
2. Subscribe to status updates.
3. Validate task ID and sequence.
4. Cancel or stop on terminal state.
5. Reconnect without duplicating output processing.

## Acceptance checks

- Event sequence is replay-safe.
- Partial artifact updates are idempotent.
- Client timeout is bounded.
- Stream resume cannot change authorization scope.

## Example event sequence

```json
{"task_id":"task-123","sequence":1,"status":"working","message":"Retrieving evidence"}
{"task_id":"task-123","sequence":2,"status":"working","artifact":{"kind":"text","id":"artifact-1","content":"partial result"}}
{"task_id":"task-123","sequence":3,"status":"completed","artifact":{"kind":"text","id":"artifact-1","content":"final result"}}
```

Store the last processed `(task_id, sequence)` and ignore replayed sequences. Artifact updates should replace or merge by artifact ID according to a documented merge rule.

## References

- [A2A streaming](https://a2a-protocol.org/latest/specification/)
- [A2A protocol](https://a2a-protocol.org/)
- [Video search](https://www.youtube.com/results?search_query=A2A+streaming+events+tutorial)
