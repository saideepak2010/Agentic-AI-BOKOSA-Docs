---
title: LangGraph Normal Agent - Integrations and Toolkits
permalink: /Topic-Labs/Agentic-AI/LangGraph/Normal-Agent/Integrations-and-Toolkits/
parent: /Topic-Labs/Agentic-AI/LangGraph/Normal-Agent/
---
# LangGraph Normal Agent - Integrations and Toolkits

## Detailed implementation
Register model, MCP, A2A, RAG, SharePoint, Git, Azure and database toolkits with version, credential, risk and retry metadata.

### Azure/SharePoint/Git
Use Entra/workload identity and separate read/write identities. Pin Azure index/model/source and Git commit/repository.

### Arize and Dynatrace
Arize evaluates tool choice/result quality. Dynatrace traces toolkit latency, errors, cost and dependencies.

### Hazelcast
Cache read-only capability/source metadata only. Never cache authorization or secret values.

## Acceptance checks
- Tool names/arguments are allowlisted.
- Write tools require interrupt/HITL.
- Toolkit fallback preserves graph revision.
