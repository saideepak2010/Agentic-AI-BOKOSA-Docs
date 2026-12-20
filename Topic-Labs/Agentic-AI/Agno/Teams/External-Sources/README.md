---
title: Agno Team - External Sources
permalink: /Topic-Labs/Agentic-AI/Agno/Teams/External-Sources/
parent: /Topic-Labs/Agentic-AI/Agno/Teams/
---
# Agno Team - External Sources

## Detailed implementation

Assign SharePoint, Git and Azure sources to named team roles with least-privilege identities and source ACL.

### SharePoint

Use OBO/read-only site/library identity. Store document ID, owner, page/section and ACL.

### Git

Pin repository/branch/commit and read-only identity. Preserve file path, commit SHA and author. Separate write automation identity.

### Azure

Use Azure AI Search/Blob/Foundry with managed/workload identity. Apply tenant/workspace/document filters and environment-specific endpoints.

### Arize and Dynatrace

Arize evaluates source relevance and groundedness per member. Dynatrace traces source latency, errors and cost.

### Hazelcast

Cache authorized source capability metadata or short-lived read candidates only. Key with tenant/workspace/member/source/ACL.

## Acceptance checks

- Per-member source credentials are least privilege.
- Shared team state cannot widen source ACL.
- Source/commit/document provenance is retained.
