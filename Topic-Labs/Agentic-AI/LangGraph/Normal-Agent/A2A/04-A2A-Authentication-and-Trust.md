---
title: A2A Authentication and Trust
permalink: /Topic-Labs/Agentic-AI/LangGraph/Normal-Agent/A2A/04-A2A-Authentication-and-Trust/
parent: /Topic-Labs/Agentic-AI/LangGraph/Normal-Agent/A2A/
---
# A2A Authentication and Trust

## Concepts

A2A authentication protects the remote task boundary. The caller must establish agent identity, customer tenant scope and artifact permissions independently.

## Example policy

```text
Caller identity -> service agent identity -> tenant/workspace claim
  -> reviewed agent card/endpoint -> task permission
  -> artifact ACL -> audit event
```

## Acceptance checks

- Endpoint uses HTTPS and verified identity.
- Service accounts use least privilege.
- Task and artifact ACLs match the workspace.
- Agent-card discovery cannot grant writes.
- Cross-agent payloads are schema-validated.

## References

- [A2A authentication](https://a2a-protocol.org/latest/specification/)
- [MCP security](https://modelcontextprotocol.io/specification/latest)
- [Video search](https://www.youtube.com/results?search_query=A2A+authentication+security+tutorial)
