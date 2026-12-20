---
title: Forward-Deployed Delivery - Architecture Review
permalink: /Topic-Labs/Agentic-AI/Forward-Deployed-Delivery/02-Architecture-Review/
parent: /Topic-Labs/Agentic-AI/Forward-Deployed-Delivery/
---
# Forward-Deployed Delivery - Architecture Review

## Learning objective
Validate control/data-plane boundaries, identity, networking, integrations and failure isolation.

## Steps
1. Draw control plane, data plane and external systems.
2. Document identity and trust boundaries.
3. Map network paths, proxies and firewall rules.
4. Identify MCP/A2A, database and model endpoints.
5. Produce threat and failure matrices.
6. Record approval for consequential actions.

## Acceptance checks
- No arbitrary code is trusted from users.
- Tool/database writes have authorization and HITL.
- Network and identity assumptions are explicit.
