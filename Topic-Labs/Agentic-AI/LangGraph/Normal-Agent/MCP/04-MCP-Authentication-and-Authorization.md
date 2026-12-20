---
title: MCP Authentication and Authorization
permalink: /Topic-Labs/Agentic-AI/LangGraph/Normal-Agent/MCP/04-MCP-Authentication-and-Authorization/
parent: /Topic-Labs/Agentic-AI/LangGraph/Normal-Agent/MCP/
---
# MCP Authentication and Authorization

## Concepts

Authentication proves the caller identity. Authorization determines operations and resources. OAuth/SSO may protect the MCP transport, but the tool implementation must enforce tenant scope and record-level permissions.

## Example policy

```text
transport: OAuth or short-lived bearer token
server: reviewed allowlist
tool: workspace.read/document.search
caller: user or service account
workspace: server-side binding
write: human approval
admin: separate privileged account
```

## Try it

- Call without credentials and expect denial.
- Call with only read scope and attempt write tool.
- Call with a user from workspace A for workspace B.
- Rotate/revoke credentials and retry.

## Acceptance checks

- 401 is used for missing/invalid identity.
- 403 is used for valid identity lacking permission.
- Service accounts use independent scopes.
- Secret/credential values are absent from logs.

## References

- [MCP security](https://modelcontextprotocol.io/specification/latest#security-and-trust-safety)
- [Agno MCP auth](https://docs.agno.com/features/security-and-auth)
- [Video search](https://www.youtube.com/results?search_query=MCP+OAuth+authorization+tutorial)
