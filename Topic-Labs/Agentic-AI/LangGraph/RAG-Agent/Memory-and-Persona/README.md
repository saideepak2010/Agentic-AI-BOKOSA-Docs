---
title: LangGraph RAG Agent - Memory and Persona
permalink: /Topic-Labs/Agentic-AI/LangGraph/RAG-Agent/Memory-and-Persona/
parent: /Topic-Labs/Agentic-AI/LangGraph/RAG-Agent/
---
# LangGraph RAG Agent - Memory and Persona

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
