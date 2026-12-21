---
title: Agno Team - External Sources
permalink: /Topic-Labs/Agentic-AI/Agno/Teams/External-Sources/
parent: /Topic-Labs/Agentic-AI/Agno/Teams/
---
# Agno Team - External Sources

## Documents

- [Agno Teams - External Sources- Architecture and Boundaries](01-Architecture-and-Boundaries.md)
- [Agno Teams - External Sources- Implementation Playbook](02-Implementation-Playbook.md)
- [Agno Teams - External Sources- Azure, SharePoint, Git, and External Systems](03-Enterprise-Integrations.md)
- [Agno Teams - External Sources- Testing, Observability, and Operations](04-Testing-Observability-and-Operations.md)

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
