---
title: Agno Team - Databases
permalink: /Topic-Labs/Agentic-AI/Agno/Teams/Databases/
parent: /Topic-Labs/Agentic-AI/Agno/Teams/
---
# Agno Team - Databases

## Documents

- [Agno Teams - Databases- Architecture and Boundaries](01-Architecture-and-Boundaries.md)
- [Agno Teams - Databases- Implementation Playbook](02-Implementation-Playbook.md)
- [Agno Teams - Databases- Azure, SharePoint, Git, and External Systems](03-Enterprise-Integrations.md)
- [Agno Teams - Databases- Testing, Observability, and Operations](04-Testing-Observability-and-Operations.md)

## Steps
1. Bind team/session and member-run databases.
2. Bind shared knowledge and vector storage.
3. Bind team memory namespace separately.
4. Bind approval/audit database.
5. Enforce one environment per set of bindings.
6. Test private and shared namespace isolation.

## Acceptance
- Member runs are separated or linked by controlled run IDs.
- Shared memory is explicitly authorized.
- Database credentials remain environment-specific.

## Detailed database design

Bind team/session/run databases, shared knowledge/vector storage, memory namespace and approval/audit store separately. Azure Database for PostgreSQL or managed PostgreSQL is suitable for durable state. Hazelcast may cache shared team status or metadata, keyed by tenant/workspace/team namespace.

Dynatrace correlates team/member/database latency. Arize correlates team runs, evidence and answer quality.

## Test matrix

- Private member memory cannot leak across users.
- Shared team state is workspace-authorized.
- Member DB and team DB restores remain consistent.

## Detailed implementation

Separate team/session, member-run, shared knowledge, memory, vector and approval/audit databases. Use environment-specific database IDs and role-specific identities.

## Azure/PostgreSQL

Use Azure PostgreSQL or approved PostgreSQL for team/session state and vector data where appropriate. Use managed identity/workload identity and read-only reporting accounts.

## Configuration
```yaml
databases:
  team_sessions: dev-agno-team-sessions
  member_runs: dev-agno-member-runs
  shared_knowledge: dev-team-rag
  memory: dev-team-memory
  audit: dev-team-audit
```

## Hazelcast

Cache only approved team capability, routing or lookup metadata. Use team/workspace/user/namespace keys and invalidate on role/spec/memory changes.

## Arize and Dynatrace

Arize correlates member runs and evidence quality. Dynatrace tracks database pools, latency and failures.

## Acceptance
- Private memory cannot appear in shared namespaces.
- Member runs are reconciled by explicit IDs.
- DB credentials are environment-specific.
