---
title: LangGraph Normal Agent - Memory and Persona
permalink: /Topic-Labs/Agentic-AI/LangGraph/Normal-Agent/Memory-and-Persona/
parent: /Topic-Labs/Agentic-AI/LangGraph/Normal-Agent/
---
# LangGraph Normal Agent - Memory and Persona

## Documents

- [LangGraph Normal-Agent - Memory and Persona- Architecture and Boundaries](01-Architecture-and-Boundaries.md)
- [LangGraph Normal-Agent - Memory and Persona- Implementation Playbook](02-Implementation-Playbook.md)
- [LangGraph Normal-Agent - Memory and Persona- Azure, SharePoint, Git, and External Systems](03-Enterprise-Integrations.md)
- [LangGraph Normal-Agent - Memory and Persona- Testing, Observability, and Operations](04-Testing-Observability-and-Operations.md)

## Detailed implementation
Store persona/goals/skills in graph spec. Use checkpointer thread state and Store approved cross-thread facts.

### Azure/database
Persist with Azure PostgreSQL or approved DB/Store, managed identity and secret refs.

### Arize and Dynatrace
Arize evaluates memory relevance/leakage/outcome. Dynatrace monitors Store/checkpointer latency/errors.

### Hazelcast
Cache approved shared facts/capability metadata only with tenant/workspace/namespace/TTL. Never use cache as private memory or authorization.

## Acceptance checks
- Memory cannot widen route/tool/database scope.
- Private namespace remains user/tenant scoped.
- Persona/skill revisions are traceable.
