---
title: LangGraph Team - External Sources
permalink: /Topic-Labs/Agentic-AI/LangGraph/Teams/External-Sources/
parent: /Topic-Labs/Agentic-AI/LangGraph/Teams/
---
# LangGraph Team - External Sources

## Detailed implementation

Assign SharePoint, Git and Azure sources to specific member subgraphs. Apply source ACL before retrieval and again before merge.

### SharePoint

Use OBO/read-only site/library identity and preserve document/owner/page/ACL metadata.

### Git

Pin repository/branch/commit and preserve file path/SHA. Separate read/write identity.

### Azure

Use Azure AI Search/Blob/Foundry/PostgreSQL with managed/workload identity and tenant/workspace/document filters.

### Arize, Dynatrace and Hazelcast

Arize evaluates member/subgraph source relevance and groundedness. Dynatrace traces source latency/errors/cost. Hazelcast caches authorized source metadata/candidates only.

## Acceptance checks

- Shared team state cannot widen source ACL.
- Source/commit/document provenance survives merge.
- Write source credentials require separate approval.
