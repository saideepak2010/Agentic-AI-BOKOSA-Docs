---
title: LangGraph RAG Agent - Agent Type and ADK Mapping
permalink: /Topic-Labs/Agentic-AI/LangGraph/RAG-Agent/Agent-Type-and-ADK/
parent: /Topic-Labs/Agentic-AI/LangGraph/RAG-Agent/
---
# LangGraph RAG Agent - Agent Type and ADK Mapping

## Agent type

This is a **RAG agent**: a retrieval and generation StateGraph with sufficiency gates.

Use LangGraph RAG stages as a deterministic StateGraph. An ADK-style retrieval or reviewer agent is a typed external node.

## Configuration
1. Pin RAG profile and graph revision.
2. Register external ADK agent card/task endpoint.
3. Authenticate caller and remote agent.
4. Validate returned artifacts against schema/ACL/citations.
5. Store task/artifact/checkpoint IDs.
6. Route to sufficiency, retry or abstention predicates.

## Acceptance
- Remote ADK result cannot widen retrieval scope.
- Remote agent identity is traceable.
- RAG grounding remains local and verified.

## Runtime implementation detail

Remote ADK retrieval/reviewer agents are external RAG nodes. Pass source/tenant/workspace scope and receive task/artifact IDs. Reapply Azure/A2A identity, document ACL, citation and reranking checks locally.

Use Arize for retrieval and groundedness evaluation and Dynatrace for service latency/cost. Hazelcast may cache authorized retrieval metadata only; vector content and ACL remain in their source systems.
