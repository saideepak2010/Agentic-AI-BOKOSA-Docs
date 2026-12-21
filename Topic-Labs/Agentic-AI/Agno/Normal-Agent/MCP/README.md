---
title: Agno Normal Agent - MCP
permalink: /Topic-Labs/Agentic-AI/Agno/Normal-Agent/MCP/
parent: /Topic-Labs/Agentic-AI/Agno/Normal-Agent/
---
# Agno Normal Agent - MCP

## Documents

- [MCP Concepts and Architecture](01-MCP-Concepts.md)
- [Building an MCP Server](02-Building-an-MCP-Server.md)
- [Consuming MCP Tools](03-Consuming-MCP-Tools.md)
- [MCP Authentication and Authorization](04-MCP-Authentication-and-Authorization.md)
- [MCP Lifecycle and Paused Runs](05-MCP-Lifecycle-and-Paused-Runs.md)

## Learning objective
Configure MCP discovery, OAuth/OBO tokens and tool allowlists for one normal Agno agent.

## Configuration steps
1. Register MCP server endpoint and owner group per environment.
2. Request OAuth/OBO scopes.
3. Obtain MCP owner approval.
4. Allowlist JSON-schema tools.
5. Map read/write/admin risk.
6. Recheck caller and workspace permission before tool execution.

## Example
```yaml
mcp:
  server_id: support-search
  transport: streamable_http
  environment: dev
  oauth_ref: secret:mcp/support/dev
  allowed_tools: [search_documents]
  owner_group: MCP-Data-Owners
```

## Try it
1. List tools with no token.
2. Call a read tool with Viewer permission.
3. Attempt an unregistered tool.
4. Attempt a write tool from Viewer and verify denial or HITL.

## Detailed implementation

### Server registration

Register server ID, endpoint, transport, environment, owner group, OAuth/OBO credential reference and approved tool names. MCP server discovery is not authorization.

### Tool contract

Each tool must have a JSON schema, read/write/admin risk, timeout, retry/idempotency rule and HITL requirement.

### Identity

Use Entra/OIDC for federated user identity and OBO when the downstream MCP server must act for the user. Use separate service accounts for unattended calls.

### Azure/SharePoint/Git

For enterprise sources, MCP tools should resolve workspace/tenant/record ACL before querying Azure, SharePoint or Git. Never pass caller role as an argument as proof of authorization.

### Arize and Dynatrace

Arize evaluates whether tool selection and arguments are correct. Dynatrace traces server, tool, latency and failures.

### Hazelcast

Cache only short-lived tool capability/server health metadata. Never cache OAuth tokens or authorization decisions.

## Acceptance checks

- MCP owner approval is recorded.
- Tool arguments are schema-validated.
- OBO audience/scope is environment-specific.
- Write tools require HITL and replay-safe keys.
