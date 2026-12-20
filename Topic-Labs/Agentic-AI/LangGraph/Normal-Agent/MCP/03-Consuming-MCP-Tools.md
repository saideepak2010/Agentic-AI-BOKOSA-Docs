---
title: Consuming MCP Tools
permalink: /Topic-Labs/Agentic-AI/LangGraph/Normal-Agent/MCP/03-Consuming-MCP-Tools/
parent: /Topic-Labs/Agentic-AI/LangGraph/Normal-Agent/MCP/
---
# Consuming MCP Tools

## Concepts

A client should discover tools, validate schemas, present consent and execute only allowlisted tool names.

## Example

```text
Discovery
  -> schema validation
  -> caller/workspace authorization
  -> consent
  -> tool call
  -> timeout
  -> observation
  -> audit
```

## Python-style guard

```python
ALLOWED_TOOLS = {"get_workspace_status", "search_documents"}


def execute_tool(name: str, arguments: dict):
    if name not in ALLOWED_TOOLS:
        raise PermissionError("MCP tool is not allowlisted")
    if not isinstance(arguments, dict):
        raise TypeError("Arguments must be an object")
    # Call the MCP client with a timeout and server identity.
```

## Acceptance checks

- Tool discovery cannot bypass the application allowlist.
- Arguments are bounded.
- Consent is explicit for writes.
- Tool failures and malformed results are handled.

## References

- [MCP client features](https://modelcontextprotocol.io/specification/latest#client-features)
- [Agno MCP client](https://docs.agno.com/features/mcp-server)
- [Video search](https://www.youtube.com/results?search_query=MCP+client+tool+calling+tutorial)
