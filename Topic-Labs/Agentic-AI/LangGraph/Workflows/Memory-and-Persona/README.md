---
title: LangGraph Workflow - Memory and Persona
permalink: /Topic-Labs/Agentic-AI/LangGraph/Workflows/Memory-and-Persona/
parent: /Topic-Labs/Agentic-AI/LangGraph/Workflows/
---
# LangGraph Workflow - Memory and Persona

## Detailed implementation
Store persona/skills in workflow spec. Use checkpointer for thread state and Store for approved cross-thread facts.

### Azure/database
Persist in Azure PostgreSQL or approved DB/Store with managed identity/secret refs.

### Arize and Dynatrace
Arize evaluates memory relevance/leakage/outcome. Dynatrace monitors Store/checkpointer latency and failures.

### Hazelcast
Cache approved shared workflow facts/capability metadata with tenant/workspace/namespace/TTL. Never use cache as private memory or authorization.

## Acceptance checks
- Memory cannot bypass workflow conditions.
- Shared facts are authorized.
- Persona/skill revisions are traceable.
