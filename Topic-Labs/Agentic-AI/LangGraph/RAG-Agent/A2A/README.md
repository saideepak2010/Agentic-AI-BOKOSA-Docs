---
title: LangGraph RAG Agent - A2A
permalink: /Topic-Labs/Agentic-AI/LangGraph/RAG-Agent/A2A/
parent: /Topic-Labs/Agentic-AI/LangGraph/RAG-Agent/
---
# LangGraph RAG Agent - A2A

## Documents

- [A2A Concepts and Agent Cards](01-A2A-Concepts-and-Agent-Cards.md)
- [A2A Task Lifecycle and Artifacts](02-Task-Lifecycle-and-Artifacts.md)
- [A2A Streaming and Events](03-Streaming-and-Events.md)
- [A2A Authentication and Trust](04-A2A-Authentication-and-Trust.md)

## Detailed implementation

Wrap remote retrieval/reviewer agents in dedicated graph nodes. Persist task/artifact IDs in graph state/checkpointer.

## Configuration
1. Allowlist agent card and endpoint.
2. Authenticate task caller and remote agent.
3. Submit thread/workspace/RAG profile/source scope.
4. Validate returned artifacts against schema/ACL/citations.
5. Update state only after validation.
6. Route to sufficiency, retry or abstention predicate.

## Azure/Entra

Use Entra OIDC/OBO or workload identity for remote Azure/A2A retrieval. Preserve original user subject and approved audience.

## Arize and Dynatrace

Arize evaluates remote passage relevance/groundedness. Dynatrace measures remote task and node latency.

## Hazelcast

Cache only authorized remote source metadata or short-lived candidates. Use tenant/workspace/thread/task keys and invalidate on ACL/profile/source changes.

## Acceptance
- Remote artifact cannot widen retrieval ACL.
- Task replay is deduplicated.
- Source and citation evidence remains verifiable.
