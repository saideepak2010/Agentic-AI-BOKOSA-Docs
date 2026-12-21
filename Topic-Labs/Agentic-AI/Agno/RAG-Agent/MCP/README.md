---
title: Agno RAG Agent - MCP
permalink: /Topic-Labs/Agentic-AI/Agno/RAG-Agent/MCP/
parent: /Topic-Labs/Agentic-AI/Agno/RAG-Agent/
---
# Agno RAG Agent - MCP

## Documents

- [MCP Concepts and Architecture](01-MCP-Concepts.md)
- [Building an MCP Server](02-Building-an-MCP-Server.md)
- [Consuming MCP Tools](03-Consuming-MCP-Tools.md)
- [MCP Authentication and Authorization](04-MCP-Authentication-and-Authorization.md)
- [MCP Lifecycle and Paused Runs](05-MCP-Lifecycle-and-Paused-Runs.md)

## Detailed implementation

Expose MCP retrieval tools only through the Agno runtime. A tool call must carry server-side caller/workspace identity and a bounded source/query. Validate JSON schema, scope and workspace ACL before calling the MCP server.

### Azure and external sources

Map SharePoint, Git and Azure AI Search tools to separate MCP server identities. Use OBO for user-bound SharePoint access, managed/workload identity for Azure, and read-only service identity for Git. Persist source URL, repository/commit/path, page/section, content hash and ACL.

### Arize and Dynatrace

Arize evaluates retrieval relevance and groundedness for MCP-retrieved passages. Dynatrace traces server/tool latency, failures and identity dependency health.

### Hazelcast

Cache only source capability metadata or authorized candidate IDs with short TTL. Never cache private passages or ACL decisions.

## Try it

1. Call the MCP server with no token.
2. Call a read-only tool with valid user scope.
3. Change workspace/source and verify denial.
4. Retry a read tool after revocation.

## Acceptance checks

- MCP discovery is not permission.
- Workspace and source ACL are checked before and after tool response.
- Write tools require separate HITL approval.
