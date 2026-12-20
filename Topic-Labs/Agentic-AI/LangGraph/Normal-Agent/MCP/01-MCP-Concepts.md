---
title: MCP Concepts and Architecture
permalink: /Topic-Labs/Agentic-AI/LangGraph/Normal-Agent/MCP/01-MCP-Concepts/
parent: /Topic-Labs/Agentic-AI/LangGraph/Normal-Agent/MCP/
---
# MCP Concepts and Architecture

## Concepts

MCP separates hosts, clients and servers. Servers expose resources, prompts and tools over a JSON-RPC-based protocol. Tool descriptions are untrusted metadata until reviewed.

```text
Host UI/application
  -> MCP client
  -> MCP server
  -> reviewed resource/tool implementation
  -> external API/database
```

## Trust boundaries

- Host obtains caller consent.
- Client validates server identity and transport.
- Server validates arguments and caller authorization.
- Tool implementation enforces tenant/record permissions.
- Resources/prompts/tools are not implicit access grants.

## References

- [MCP specification](https://modelcontextprotocol.io/specification/latest)
- [MCP architecture](https://modelcontextprotocol.io/docs/learn/architecture)
- [Video search](https://www.youtube.com/results?search_query=MCP+protocol+architecture+tutorial+tamil)

## Example

```text
Caller
  -> authorized API host
  -> MCP client with explicit endpoint allowlist
  -> MCP server
  -> tool: search_workspace_documents(query, workspace_id)
  -> application authorization check
  -> tenant-scoped document index
```

The MCP server does not replace the workspace authorization check. The tool implementation must resolve the caller and workspace from server-side identity before retrieval.

## Try it

1. Start with one local MCP server and one read-only tool.
2. List tools without a bearer token and verify the expected unauthorized behavior.
3. Call the server with a read scope and search one permitted workspace.
4. Change the workspace ID and verify cross-workspace denial.
5. Add an unknown tool name and verify it is not discovered or invoked.
