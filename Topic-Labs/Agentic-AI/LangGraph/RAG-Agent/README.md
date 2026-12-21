---
title: LangGraph RAG Agent Labs
permalink: /Topic-Labs/Agentic-AI/LangGraph/RAG-Agent/
parent: /Topic-Labs/Agentic-AI/LangGraph/
---
# LangGraph RAG Agent Labs

## Subfolders

- [LangGraph RAG Agent - A2A](A2A/README.md)
- [LangGraph RAG Agent - Agent Type and ADK Mapping](Agent-Type-and-ADK/README.md)
- [LangGraph RAG Agent - Databases](Databases/README.md)
- [LangGraph RAG Agent - Docker and Kubernetes](Docker-Kubernetes-and-Agents/README.md)
- [LangGraph RAG Agent - External Sources](External-Sources/README.md)
- [LangGraph RAG Agent - Integrations and Toolkits](Integrations-and-Toolkits/README.md)
- [LangGraph RAG Agent - MCP](MCP/README.md)
- [LangGraph RAG Agent - Memory and Persona](Memory-and-Persona/README.md)
- [LangGraph RAG Agent - Observability and Reliability](Observability-and-Reliability/README.md)
- [LangGraph RAG Agent - RBAC and Identity](RBAC-and-Identity/README.md)
- [LangGraph RAG Agent - Workspace and Lifecycle](Workspace-and-Lifecycle/README.md)

## Documents

- [LangGraph RAG Agent - Detailed Configuration Matrix](Configuration-Matrix.md)

## Learning order

1. RAG StateGraph.
2. Document chunking.
3. Embedding model selection.
4. Vector database configuration.
5. Hybrid search.
6. Reranking.
7. Grounded citations.
8. ACL-filtered retrieval.
9. MCP retrieval tools.
10. A2A retrieval agents.

## Lab topics

- [RAG StateGraph](01-RAG-StateGraph.md)
- [Document chunking](02-Document-Chunking.md)
- [Embedding model selection](03-Embedding-Model-Selection.md)
- [Vector database configuration](04-Vector-Database-Configuration.md)
- [Hybrid search](05-Hybrid-Search.md)
- [Reranking](06-Reranking.md)
- [Grounded citations](07-Grounded-Citations.md)
- [ACL and tenant retrieval](08-ACL-and-Tenant-Retrieval.md)
- [MCP retrieval tools](09-MCP-Retrieval-Tools.md)
- [A2A retrieval agent](10-A2A-Retrieval-Agent.md)
- [Detailed RAG-agent configuration matrix](Configuration-Matrix.md)
- [Agent type and ADK mapping](Agent-Type-and-ADK/README.md)
- [SharePoint, Git and Azure external sources](External-Sources/README.md)

## Detailed configuration topics

- [A2A](A2A/README.md)
- [Databases](Databases/README.md)
- [Docker/Kubernetes](Docker-Kubernetes-and-Agents/README.md)
- [Integrations and toolkits](Integrations-and-Toolkits/README.md)
- [MCP](MCP/README.md)
- [Memory and persona](Memory-and-Persona/README.md)
- [Observability and reliability](Observability-and-Reliability/README.md)
- [RBAC and identity](RBAC-and-Identity/README.md)
- [Workspace and lifecycle](Workspace-and-Lifecycle/README.md)

## Reference MCP/A2A source pages

- [MCP concepts](MCP/01-MCP-Concepts.md)
- [MCP server](MCP/02-Building-an-MCP-Server.md)
- [MCP client](MCP/03-Consuming-MCP-Tools.md)
- [MCP authentication](MCP/04-MCP-Authentication-and-Authorization.md)
- [MCP lifecycle](MCP/05-MCP-Lifecycle-and-Paused-Runs.md)
- [A2A agent cards](A2A/01-A2A-Concepts-and-Agent-Cards.md)
- [A2A task lifecycle](A2A/02-Task-Lifecycle-and-Artifacts.md)
- [A2A streaming](A2A/03-Streaming-and-Events.md)
- [A2A authentication](A2A/04-A2A-Authentication-and-Trust.md)

The retrieval graph must record source IDs and enforce authorization before reranking or context assembly.
