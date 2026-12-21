---
title: Agno RAG Agent - Agent Type and ADK Mapping
permalink: /Topic-Labs/Agentic-AI/Agno/RAG-Agent/Agent-Type-and-ADK/
parent: /Topic-Labs/Agentic-AI/Agno/RAG-Agent/
---
# Agno RAG Agent - Agent Type and ADK Mapping

## Documents

- [Agno RAG-Agent - Agent Type and ADK- Architecture and Boundaries](01-Architecture-and-Boundaries.md)
- [Agno RAG-Agent - Agent Type and ADK- Implementation Playbook](02-Implementation-Playbook.md)
- [Agno RAG-Agent - Agent Type and ADK- Azure, SharePoint, Git, and External Systems](03-Enterprise-Integrations.md)
- [Agno RAG-Agent - Agent Type and ADK- Testing, Observability, and Operations](04-Testing-Observability-and-Operations.md)

## Agent type

This is a **RAG agent**: knowledge retrieval and reranking feed grounded generation.

An Agno RAG agent combines knowledge storage, retrieval, reranking and generation. If an ADK-style retrieval or reviewer agent participates, it is an external component, not a permission provider.

## Configuration
1. Pin RAG profile and embedding/index versions.
2. Register an ADK-style remote retrieval/reviewer card only if required.
3. Authenticate the remote task caller.
4. Map remote capabilities to read-only or review-only scopes.
5. Reapply tenant ACL and citation validation locally.

## Runtime implementation detail

An ADK-style retrieval/reviewer agent is an external component. Authenticate the task, pass source and workspace scope, and reapply retrieval ACL/citation validation locally. Azure AI Search, Blob or Foundry resources require environment-specific identity and index bindings.

Send retrieval/groundedness metrics to Arize and service latency/cost to Dynatrace. Hazelcast can cache authorized metadata/candidates with short TTL, but never private source contents or document ACL decisions.

## Acceptance
- Remote ADK discovery cannot widen retrieval scope.
- Remote artifacts are provenance-tagged and grounded.
- RAG profile and remote agent revision are in the trace.

## References
- [Agno knowledge](https://docs.agno.com/features/sdk/knowledge)
- [Google ADK](https://google.github.io/adk-docs/)
- [A2A](https://a2a-protocol.org/latest/specification/)
