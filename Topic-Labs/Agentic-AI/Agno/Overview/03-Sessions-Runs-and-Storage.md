---
title: Agno Sessions, Runs and Storage
permalink: /Topic-Labs/Agentic-AI/Agno/Overview/03-Sessions-Runs-and-Storage/
parent: /Topic-Labs/Agentic-AI/Agno/Overview/
---
# Agno Sessions, Runs and Storage

## Concepts

A session groups conversation turns. A run records one component execution. Platform and component databases may be separate.

## Example

```text
workspace -> session -> run -> tool observations -> trace
```

```python
# Runtime state record
session_id = "session-123"
run_id = "run-456"
db_id = "support-db"
```

## Try it

Create one session and execute multiple runs. Query runs by session and database ID. Stop the process and verify data persists in PostgreSQL.

## Acceptance checks

- Session and run IDs are unique.
- Database ID identifies the correct store.
- Private session access is isolated.
- Direct SQL reporting cannot bypass application controls.

## References

- [Agno storage](https://docs.agno.com/features/storage)
- [Agno Agent API](https://docs.agno.com/features/api)
- [Video search](https://www.youtube.com/results?search_query=Agno+PostgreSQL+sessions+runs+tutorial)
