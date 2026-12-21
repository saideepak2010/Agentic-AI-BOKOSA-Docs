---
title: Agno RAG Agent - Memory and Persona
permalink: /Topic-Labs/Agentic-AI/Agno/RAG-Agent/Memory-and-Persona/
parent: /Topic-Labs/Agentic-AI/Agno/RAG-Agent/
---
# Agno RAG Agent - Memory and Persona

## Documents

- [Agno RAG-Agent - Memory and Persona- Architecture and Boundaries](01-Architecture-and-Boundaries.md)
- [Agno RAG-Agent - Memory and Persona- Implementation Playbook](02-Implementation-Playbook.md)
- [Agno RAG-Agent - Memory and Persona- Azure, SharePoint, Git, and External Systems](03-Enterprise-Integrations.md)
- [Agno RAG-Agent - Memory and Persona- Testing, Observability, and Operations](04-Testing-Observability-and-Operations.md)

## Detailed implementation

Persona defines concise/evidence-led output style. Memory may store approved user preferences but never source authorization or retrieved passage scope.

## Memory boundaries

- Thread memory: current RAG conversation.
- User memory: explicit approved preferences.
- Shared memory: workspace facts with namespace ACL.
- Learning memory: derived facts requiring review.

## Azure and database

Persist in environment-specific Agno/Azure PostgreSQL storage. Use managed identity and Key Vault-backed credentials.

## Arize and Dynatrace

Arize checks whether memory improves or leaks response quality. Dynatrace monitors memory-store latency and failures.

## Hazelcast

Hazelcast may cache approved shared lookup facts or conversation metadata with tenant/user/namespace keys and short TTL. It cannot serve private memory as the source of truth.

## Steps
1. Set evidence-led, concise persona.
2. Store approved user preferences only when needed.
3. Keep private memory user-scoped.
4. Keep document ACL separate from memory.
5. Support memory deletion/reset.
6. Prevent memory text from changing source authorization.

## Acceptance
- Memory cannot invent authorized sources.
- Private memory cannot cross users.
- Persona cannot alter RAG/ACL policy.
- Retrieved passages remain cited.
