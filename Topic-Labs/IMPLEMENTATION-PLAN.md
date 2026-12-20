---
title: Implemented Agentic AI Learning Path
permalink: /Topic-Labs/IMPLEMENTATION-PLAN/
parent: /Topic-Labs/
---
# Implemented Agentic AI Learning Path

This document mirrors the implementation status of the [external detailed plan](../../agentic%20ai%20learning%20path/Agentic%20AI%20Learning%20Path%20-%20Implementation%20Plan.md).

## Implemented now

- Agentic-AI framework comparison.
- Agno normal agent, RAG, team and workflow indexes.
- LangGraph normal agent, RAG, team and workflow indexes.
- RBAC and OAuth/OBO identity labs.
- Workspace and immutable spec lifecycle.
- RAG embedding, reranking and vector database labs.
- LangGraph conditional-edge lab.
- Token/cost observability lab.
- Agent pod architecture lab.
- Common Docker/Kubernetes, database, memory, integration and delivery indexes.

## Implementation batches

1. Foundation and shared identity labs.
2. Agno normal/RAG/team/workflow tracks.
3. LangGraph normal/RAG/team/workflow tracks.
4. MCP/A2A integration under each pattern.
5. Spec/artifact/environment lifecycle.
6. RAG, database and memory labs.
7. Docker/Kubernetes and agent pods.
8. Dynatrace/OpenTelemetry/evaluation labs.
9. Forward-deployed delivery.

## Dependency order

```text
Python/FastAPI/Pydantic
  -> LLM/prompt/persona/skills
  -> Normal agents
  -> RAG agents
  -> Teams
  -> Workflows
  -> MCP/A2A
  -> RBAC/OBO/federated environments
  -> spec/artifact lifecycle
  -> databases/vector/RAG
  -> Docker/Kubernetes
  -> observability/Dynatrace
  -> forward-deployed delivery
```

## Individual lab format

- Concept and learning objective.
- Trust and authorization boundaries.
- Runnable or architectural example.
- Local/no-account route where possible.
- Acceptance tests.
- Evidence to save.
- Official references.
- Verified/direct Tamil video where available.

## Status rules

A README link that names a future lab is a roadmap entry until that Markdown file exists. Implemented pages must include an example, acceptance checks and references.
