---
title: Building an MCP Server
permalink: /Topic-Labs/Agentic-AI/LangGraph/Normal-Agent/MCP/02-Building-an-MCP-Server/
parent: /Topic-Labs/Agentic-AI/LangGraph/Normal-Agent/MCP/
---
# Building an MCP Server

## Concepts

Start with a narrow read-only server. Publish explicit JSON schemas, names and annotations, and keep application authorization in the implementation.

## Example

```python

def get_workspace_status(workspace_id: str) -> dict:
    """Read-only MCP tool; application authorization is required before this call."""
    if not workspace_id:
        raise ValueError("workspace_id is required")
    return {"workspace_id": workspace_id, "status": "active"}
```

Expose this only through a JSON-RPC/MCP SDK wrapper and never pass caller role or tenant fields as proof of authorization.

## Try it

1. Start server on localhost only.
2. List tools.
3. Call the read-only tool.
4. Reject unknown or extra arguments.
5. Repeat with an unauthorized caller.

## Acceptance checks

- Server card details are accurate.
- Tool schema is bounded.
- Tool call revalidates permissions.
- Non-local network exposure is blocked.

## References

- [MCP server features](https://modelcontextprotocol.io/specification/latest#server-features)
- [MCP tools](https://modelcontextprotocol.io/specification/latest#tools)
- [Video search](https://www.youtube.com/results?search_query=MCP+server+python+tutorial)
