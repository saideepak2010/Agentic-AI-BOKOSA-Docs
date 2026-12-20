---
title: Agno Tools and Authorization
permalink: /Topic-Labs/Agentic-AI/Agno/Overview/02-Tools-and-Authorization/
parent: /Topic-Labs/Agentic-AI/Agno/Overview/
---
# Agno Tools and Authorization

## Concepts

Tools are executable operations. Add JSON validation, tenant/workspace checks, risk classification and approval policy before execution.

## Example

```python

def search_documents(query: str, workspace_id: str) -> dict:
    """Read-only workspace search. Authorization is required before calling this function."""
    if not workspace_id:
        raise ValueError("workspace_id is required")
    return {"workspace_id": workspace_id, "query": query, "matches": []}


def delete_document(document_id: str, workspace_id: str) -> dict:
    raise PermissionError("Destructive operation requires approval")
```

## Acceptance checks

- Read and write tools use separate credentials.
- Workspace ID comes from server-side context.
- Unknown tool names are denied.
- Delete/write actions require HITL.

## References

- [Agno security and auth](https://docs.agno.com/features/security-and-auth)
- [Agno MCP tools](https://docs.agno.com/features/mcp-server)
- [Video search](https://www.youtube.com/results?search_query=Agno+tools+authorization+tutorial)
