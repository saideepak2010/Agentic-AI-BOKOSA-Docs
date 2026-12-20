---
title: A2A Task Lifecycle and Artifacts
permalink: /Topic-Labs/Agentic-AI/LangGraph/Normal-Agent/A2A/02-Task-Lifecycle-and-Artifacts/
parent: /Topic-Labs/Agentic-AI/LangGraph/Normal-Agent/A2A/
---
# A2A Task Lifecycle and Artifacts

## Concepts

A task moves through submitted, working, input-required, completed, cancelled or failed states. Artifacts are outputs and must carry provenance and access metadata.

## Example lifecycle

```text
submit task
  -> working
  -> input-required (request approval/additional data)
  -> working
  -> completed + artifact
```

## Acceptance checks

- Task IDs are unique.
- State transitions are validated.
- Artifact ownership is workspace-bound.
- Artifacts contain source/provenance metadata.
- Cancelled/failed tasks remain auditable.

## References

- [A2A task lifecycle](https://a2a-protocol.org/latest/specification/#task-lifecycle)
- [A2A artifacts](https://a2a-protocol.org/latest/specification/)
- [Video search](https://www.youtube.com/results?search_query=A2A+task+lifecycle+artifacts+tutorial)
