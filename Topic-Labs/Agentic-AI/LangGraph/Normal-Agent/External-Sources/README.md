---
title: LangGraph Normal Agent - External Sources
permalink: /Topic-Labs/Agentic-AI/LangGraph/Normal-Agent/External-Sources/
parent: /Topic-Labs/Agentic-AI/LangGraph/Normal-Agent/
---
# LangGraph Normal Agent - External Sources

## Documents

- [LangGraph Normal-Agent - External Sources- Architecture and Boundaries](01-Architecture-and-Boundaries.md)
- [LangGraph Normal-Agent - External Sources- Implementation Playbook](02-Implementation-Playbook.md)
- [LangGraph Normal-Agent - External Sources- Azure, SharePoint, Git, and External Systems](03-Enterprise-Integrations.md)
- [LangGraph Normal-Agent - External Sources- Testing, Observability, and Operations](04-Testing-Observability-and-Operations.md)

## Detailed implementation
Add dedicated retrieval nodes for SharePoint, Git and Azure. Preserve tenant/workspace/source/ACL metadata and content hash in graph state.

### SharePoint
Use OBO/read-only site/library identity and document ACL. Store site/library/document/page/section provenance.

### Git
Pin repository/branch/commit and read-only identity. Preserve file path and commit SHA.

### Azure
Use Azure AI Search/Blob/Foundry with managed/workload identity and environment-specific endpoints/filters.

### Arize and Dynatrace
Arize evaluates source relevance/groundedness. Dynatrace traces source latency, failures and cost.

### Hazelcast
Cache authorized source capability/candidate metadata only with tenant/workspace/source/ACL keys.

## Acceptance checks
- Source read does not grant write permission.
- Resume revalidates source identity/ACL.
- Provenance survives checkpoint replay.
