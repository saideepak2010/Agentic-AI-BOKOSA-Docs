---
title: LangGraph RAG Agent - Memory and Persona
permalink: /Topic-Labs/Agentic-AI/LangGraph/RAG-Agent/Memory-and-Persona/
parent: /Topic-Labs/Agentic-AI/LangGraph/RAG-Agent/
---
# LangGraph RAG Agent - Memory and Persona

## Documents

- [LangGraph RAG-Agent - Memory and Persona- Architecture and Boundaries](01-Architecture-and-Boundaries.md)
- [LangGraph RAG-Agent - Memory and Persona- Implementation Playbook](02-Implementation-Playbook.md)
- [LangGraph RAG-Agent - Memory and Persona- Azure, SharePoint, Git, and External Systems](03-Enterprise-Integrations.md)
- [LangGraph RAG-Agent - Memory and Persona- Testing, Observability, and Operations](04-Testing-Observability-and-Operations.md)

## Detailed implementation

Use persona to make output evidence-led and concise. Use checkpointer thread state and Store for approved cross-thread facts only.

## Memory boundaries

- Thread/checkpoint: conversation state and graph progress.
- Store: approved shared facts/preferences.
- Retrieved passages: external evidence with source/ACL metadata, not memory authorization.

## Azure/database

Persist in Azure PostgreSQL or approved managed DB. Use managed identity/workload identity and secret refs.

## Arize and Dynatrace

Arize evaluates memory relevance/leakage and groundedness. Dynatrace monitors Store/checkpointer latency and failures.

## Hazelcast

Cache approved shared lookup facts only with tenant/workspace/namespace keys and short TTL.

## Acceptance
- Memory cannot widen source ACL.
- Persona cannot alter RAG policy.
- Private memory cannot cross threads/users.
