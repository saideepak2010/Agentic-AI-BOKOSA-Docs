---
title: LangGraph Normal Agent - Integrations and Toolkits
permalink: /Topic-Labs/Agentic-AI/LangGraph/Normal-Agent/Integrations-and-Toolkits/
parent: /Topic-Labs/Agentic-AI/LangGraph/Normal-Agent/
---
# LangGraph Normal Agent - Integrations and Toolkits

## Documents

- [LangGraph Normal-Agent - Integrations and Toolkits- Architecture and Boundaries](01-Architecture-and-Boundaries.md)
- [LangGraph Normal-Agent - Integrations and Toolkits- Implementation Playbook](02-Implementation-Playbook.md)
- [LangGraph Normal-Agent - Integrations and Toolkits- Azure, SharePoint, Git, and External Systems](03-Enterprise-Integrations.md)
- [LangGraph Normal-Agent - Integrations and Toolkits- Testing, Observability, and Operations](04-Testing-Observability-and-Operations.md)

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
