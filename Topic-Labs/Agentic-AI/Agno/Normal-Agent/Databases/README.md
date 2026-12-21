---
title: Agno Normal Agent - Databases
permalink: /Topic-Labs/Agentic-AI/Agno/Normal-Agent/Databases/
parent: /Topic-Labs/Agentic-AI/Agno/Normal-Agent/
---
# Agno Normal Agent - Databases

## Documents

- [Agno Normal-Agent - Databases- Architecture and Boundaries](01-Architecture-and-Boundaries.md)
- [Agno Normal-Agent - Databases- Implementation Playbook](02-Implementation-Playbook.md)
- [Agno Normal-Agent - Databases- Azure, SharePoint, Git, and External Systems](03-Enterprise-Integrations.md)
- [Agno Normal-Agent - Databases- Testing, Observability, and Operations](04-Testing-Observability-and-Operations.md)

## Learning objective
Bind one normal Agno agent to environment-specific platform, session, memory and audit databases.

## Configuration steps
1. Bind the platform database for AgentOS components and RBAC.
2. Bind a session/run database to the agent.
3. Bind memory only when user-scoped memory is required.
4. Bind approval/audit storage separately.
5. Use read-only roles for reporting tools.
6. Back up and restore each database independently.

## Example
```yaml
databases:
  platform_db_ref: dev-agno-platform
  sessions_db_ref: dev-agno-sessions
  memory_db_ref: dev-agno-memory
  audit_db_ref: dev-agent-audit
```

## Try it
1. Start two environments with separate db refs.
2. Run an agent in dev and verify no prod session is visible.
3. Restart AgentOS and retrieve the existing run.
4. Attempt direct SQL against private session tables and verify reporting-role limits.

## Acceptance checks
- Database binding is environment-specific.
- Private session data is isolated.
- Raw SQL does not bypass AgentOS authorization.
- Audit and backup retention are documented.

## Detailed database design

Use PostgreSQL/Azure Database for PostgreSQL for durable Agno platform, sessions and audit state. Use a separate memory database or approved store only when cross-session memory is needed. Bind one database ref per environment and never accept DB URLs/credentials in agent specs or prompts.

Hazelcast may provide distributed cache, locks or rate-limit counters; it is not the source of truth for sessions, approvals or audit. Arize receives run/retrieval context, and Dynatrace monitors database latency, saturation, backups and failures.

## Detailed implementation

### Database boundaries

Separate platform, session/run, memory, knowledge/vector, approval/audit and external reporting databases. Give the agent only the least-privilege identities needed by each function.

### Azure/PostgreSQL options

Use PostgreSQL/Azure Database for PostgreSQL for platform/session state. Use Azure SQL or managed vector-capable services for curated sources. Use separate read-only accounts for reporting tools.

### Agno database binding

```yaml
databases:
  platform_db_ref: dev-agno-platform
  sessions_db_ref: dev-agno-sessions
  memory_db_ref: dev-agno-memory
  knowledge_db_ref: dev-rag-store
  audit_db_ref: dev-agent-audit
```

Do not put database credentials or connection strings in prompts/spec JSON. Resolve them through secret references.

### Hazelcast

Use Hazelcast for short-lived approved capability/lookups or read-result caching. Key by tenant/workspace/database/source/artifact revision and invalidate on role/data/spec changes.

### Arize and Dynatrace

Arize traces retrieval/evaluation inputs and outputs. Dynatrace tracks connection pool, query latency, lock wait, failures and pod health. Mask private data in exported payloads.

## Test matrix

- Restart AgentOS and retrieve an existing run.
- Test cross-tenant session isolation.
- Verify database role cannot execute arbitrary SQL.
- Test backup/restore and environment promotion.
