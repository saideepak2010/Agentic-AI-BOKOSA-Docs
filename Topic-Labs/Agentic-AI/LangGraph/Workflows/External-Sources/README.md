---
title: LangGraph Workflow - External Sources
permalink: /Topic-Labs/Agentic-AI/LangGraph/Workflows/External-Sources/
parent: /Topic-Labs/Agentic-AI/LangGraph/Workflows/
---
# LangGraph Workflow - External Sources

## Documents

- [LangGraph Workflows - External Sources- Architecture and Boundaries](01-Architecture-and-Boundaries.md)
- [LangGraph Workflows - External Sources- Implementation Playbook](02-Implementation-Playbook.md)
- [LangGraph Workflows - External Sources- Azure, SharePoint, Git, and External Systems](03-Enterprise-Integrations.md)
- [LangGraph Workflows - External Sources- Testing, Observability, and Operations](04-Testing-Observability-and-Operations.md)

## Detailed implementation
Use dedicated nodes for SharePoint, Git and Azure sources. Store source ID, URL/path/commit, owner, ACL and content hash in graph state/checkpoint.

### SharePoint
Use OBO/read-only site/library identity and document ACL.

### Git
Pin repository/branch/commit. Separate read/write identities.

### Azure
Use Azure AI Search/Blob/Foundry/PostgreSQL with managed/workload identity.

### Arize and Dynatrace
Arize evaluates source relevance/groundedness. Dynatrace traces source latency, failures and cost.

### Hazelcast
Cache only authorized source capability/candidate metadata with tenant/workspace/source/ACL keys.

## Acceptance checks
- Source read does not grant write permission.
- Resume revalidates source identity/ACL.
- Provenance survives checkpoint replay.
