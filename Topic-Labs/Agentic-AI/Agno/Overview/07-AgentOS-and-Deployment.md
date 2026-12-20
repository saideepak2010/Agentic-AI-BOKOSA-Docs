---
title: Agno AgentOS and Deployment
permalink: /Topic-Labs/Agentic-AI/Agno/Overview/07-AgentOS-and-Deployment/
parent: /Topic-Labs/Agentic-AI/Agno/Overview/
---
# Agno AgentOS and Deployment

## Concepts

AgentOS hosts agents, sessions, runs, workflows, MCP tools and platform state. It is not enough to secure the model API; secure MCP and platform API endpoints too.

## Deployment checklist

- Enable JWT/OIDC authorization outside development.
- Enable user isolation for private sessions.
- Use service accounts for unattended integrations.
- Configure platform and component databases explicitly.
- Enable tracing and audit events.
- Disable exposed development tools.
- Store credentials in a secret manager.
- Back up and test each database independently.

## Try it

1. Deploy locally with private host binding.
2. Call `/health` with no token and expect 200.
3. Call the protected agent list and expect 401.
4. Call it with a valid read scope and expect 200.
5. Call it with a run scope missing and expect 403.

## References

- [AgentOS runtime](https://docs.agno.com/features/runtime)
- [Agno security](https://docs.agno.com/features/security-and-auth)
- [Video search](https://www.youtube.com/results?search_query=Agno+AgentOS+deployment+tutorial)
