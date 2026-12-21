---
title: LangGraph RAG Agent - MCP
permalink: /Topic-Labs/Agentic-AI/LangGraph/RAG-Agent/MCP/
parent: /Topic-Labs/Agentic-AI/LangGraph/RAG-Agent/
---
# LangGraph RAG Agent - MCP

## Documents

- [MCP Concepts and Architecture](01-MCP-Concepts.md)
- [Building an MCP Server](02-Building-an-MCP-Server.md)
- [Consuming MCP Tools](03-Consuming-MCP-Tools.md)
- [MCP Authentication and Authorization](04-MCP-Authentication-and-Authorization.md)
- [MCP Lifecycle and Paused Runs](05-MCP-Lifecycle-and-Paused-Runs.md)

## Detailed implementation

Add MCP search/get-document tools to dedicated graph nodes. The MCP server never replaces graph-side workspace/ACL validation.

## Configuration
1. Register server endpoint/transport/OAuth/OBO.
2. Allowlist search/get-document tools.
3. Validate query/source args in graph state.
4. Recheck source/document ACL.
5. Record source IDs/hash in state.
6. Route to rerank/sufficiency/generation.

## Arize and Dynatrace

Arize evaluates MCP-retrieved passage relevance/groundedness. Dynatrace traces MCP server/tool latency and failures.

## Hazelcast

Cache only MCP capability/source metadata. Never cache private documents or authorization decisions.

## Acceptance
- MCP discovery is not authorization.
- MCP results are revalidated locally.
- Retrieved text has provenance and source ID.
