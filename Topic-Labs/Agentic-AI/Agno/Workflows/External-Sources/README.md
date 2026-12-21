---
title: Agno Workflow - External Sources
permalink: /Topic-Labs/Agentic-AI/Agno/Workflows/External-Sources/
parent: /Topic-Labs/Agentic-AI/Agno/Workflows/
---
# Agno Workflow - External Sources

## Documents

- [Agno Workflows - External Sources- Architecture and Boundaries](01-Architecture-and-Boundaries.md)
- [Agno Workflows - External Sources- Implementation Playbook](02-Implementation-Playbook.md)
- [Agno Workflows - External Sources- Azure, SharePoint, Git, and External Systems](03-Enterprise-Integrations.md)
- [Agno Workflows - External Sources- Testing, Observability, and Operations](04-Testing-Observability-and-Operations.md)

## SharePoint
Use dedicated ingestion/research steps. Require source approval and ACL metadata. Store document ID for replay/audit.

## Git
Use read-only repository steps for evidence and separate write steps for approved automation. Pin commit/tag.

## Azure
Bind search/blob/foundry resources per environment and workflow step. Use workload identity/managed identity where supported.

## Acceptance
- Source credentials are step-specific and environment-specific.
- External source read does not grant write permission.
- Write operations require separate credentials and HITL.

## Detailed integration design

Register SharePoint, Git and Azure source bindings per workflow step and environment. Use separate read/write credentials. Preserve source revision and ACL in workflow state. Require approval for external write operations. Export source latency/errors to Dynatrace and retrieval/evidence quality to Arize. Hazelcast may cache status only with tenant/workspace-aware keys.
