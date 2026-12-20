---
title: Forward-Deployed Delivery - Federated Environment Setup
permalink: /Topic-Labs/Agentic-AI/Forward-Deployed-Delivery/04-Federated-Environment-Setup/
parent: /Topic-Labs/Agentic-AI/Forward-Deployed-Delivery/
---
# Forward-Deployed Delivery - Federated Environment Setup

## Learning objective
Configure separate dev, test, UAT and production environments with OIDC/OBO/MCP/database bindings.

## Steps
1. Register an environment-specific identity provider and group mapping.
2. Bind environment-specific databases and vector stores.
3. Register MCP servers and approved tool scopes.
4. Store credentials in a managed secret system.
5. Validate egress/private networking.
6. Test role and OBO behavior in each environment.

## Acceptance checks
- One environment cannot receive another environment's secrets.
- MCP owner approval is environment-specific.
- Database and source ACL tests pass.
