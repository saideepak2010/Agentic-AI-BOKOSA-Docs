---
title: Agno Normal Agent - Workspace and Lifecycle
permalink: /Topic-Labs/Agentic-AI/Agno/Normal-Agent/Workspace-and-Lifecycle/
parent: /Topic-Labs/Agentic-AI/Agno/Normal-Agent/
---
# Agno Normal Agent - Workspace and Lifecycle

## Documents

- [Agno Normal-Agent - Workspace and Lifecycle- Architecture and Boundaries](01-Architecture-and-Boundaries.md)
- [Agno Normal-Agent - Workspace and Lifecycle- Implementation Playbook](02-Implementation-Playbook.md)
- [Agno Normal-Agent - Workspace and Lifecycle- Azure, SharePoint, Git, and External Systems](03-Enterprise-Integrations.md)
- [Agno Normal-Agent - Workspace and Lifecycle- Testing, Observability, and Operations](04-Testing-Observability-and-Operations.md)

## Learning objective
Create immutable agent revisions and promote them between federated environments.

## Configuration steps
1. Create workspace and environment binding.
2. Create agent draft revision.
3. Validate prompt, model, tools, MCP/A2A and database refs.
4. Run evaluation and security checks.
5. Publish to dev/test/prod separately.
6. Rollback through a previous immutable published revision.

## Detailed lifecycle

Create a versioned Agno agent artifact with canonical JSON, content hash, source commit, reviewer, evaluation report and environment bindings. Draft -> review -> approved -> published -> deprecated -> retired.

Promotion from dev to test/prod revalidates Azure/SharePoint/Git identities, MCP/A2A approvals, database refs, secret refs and RBAC groups. Arize gates evaluate quality and groundedness; Dynatrace gates validate latency, error and dependency health. Hazelcast entries must be invalidated or namespace-switched with revision promotion.

## Detailed implementation

### Workspace model

Store tenant/workspace/environment, group mappings, spec revisions, integration refs, database refs, MCP server refs and quotas.

### Artifact lifecycle

Use Draft -> Review -> Approved -> Published -> Deprecated -> Retired. Publishing is atomic and records reviewer, source commit, validation report and environment.

### Azure/federation

Revalidate Entra group mapping, Azure endpoint, managed identity, Key Vault/secret refs, Azure AI Search and database bindings for every environment promotion.

### Arize and Dynatrace

Require quality/evaluation gates in Arize before publication. Dynatrace verifies rollout health and rollback thresholds.

### Hazelcast

Invalidate capability/tool/spec cache entries after publication, rollback or role/source change. Hazelcast is never a published spec or approval record.

## Acceptance checks

- `(artifact_id, version)` is unique.
- Promotion revalidates environment bindings.
- Rollback uses an immutable prior revision.
- Secrets/MCP/OBO approvals are environment-specific.
