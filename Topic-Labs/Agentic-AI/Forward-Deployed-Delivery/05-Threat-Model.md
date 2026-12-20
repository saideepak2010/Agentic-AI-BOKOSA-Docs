---
title: Forward-Deployed Delivery - Threat Model
permalink: /Topic-Labs/Agentic-AI/Forward-Deployed-Delivery/05-Threat-Model/
parent: /Topic-Labs/Agentic-AI/Forward-Deployed-Delivery/
---
# Forward-Deployed Delivery - Threat Model

## Learning objective
Identify agent, prompt, RAG, MCP, A2A, database and Kubernetes threats.

## Steps
1. Identify assets, identities and trust boundaries.
2. Threat-model prompt injection and data exfiltration.
3. Threat-model MCP tool and A2A agent-card abuse.
4. Threat-model database and replayed side effects.
5. Assign mitigations and owners.
6. Record residual risk and approval.

## Acceptance checks
- Prompt/RAG text is treated as untrusted.
- Tool writes require authorization/HITL.
- Replay, SSRF and secret leakage tests exist.
