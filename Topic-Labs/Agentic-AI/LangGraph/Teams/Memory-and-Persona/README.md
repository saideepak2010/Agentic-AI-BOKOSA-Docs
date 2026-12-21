---
title: LangGraph Team - Memory and Persona
permalink: /Topic-Labs/Agentic-AI/LangGraph/Teams/Memory-and-Persona/
parent: /Topic-Labs/Agentic-AI/LangGraph/Teams/
---
# LangGraph Team - Memory and Persona

## Detailed implementation

Assign persona/goals/skills to member subgraphs. Use private member memory and approved shared Store namespaces separately.

### Azure/database

Persist in Azure PostgreSQL or approved DB/Store with managed identity/secret refs. Define retention/deletion policy.

### Arize and Dynatrace

Arize evaluates memory relevance/leakage/team answer quality. Dynatrace monitors Store/checkpointer latency/errors.

### Hazelcast

Cache approved shared facts/capability metadata with tenant/workspace/team/namespace keys and TTL. Never use cache as private memory or authorization.

## Acceptance checks

- Private branch memory remains isolated.
- Shared facts are workspace authorized.
- Persona changes style, not permissions.
