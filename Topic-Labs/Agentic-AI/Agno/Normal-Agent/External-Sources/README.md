---
title: Agno Normal Agent - External Sources
permalink: /Topic-Labs/Agentic-AI/Agno/Normal-Agent/External-Sources/
parent: /Topic-Labs/Agentic-AI/Agno/Normal-Agent/
---
# Agno Normal Agent - External Sources

## Documents

- [Agno Normal-Agent - External Sources- Architecture and Boundaries](01-Architecture-and-Boundaries.md)
- [Agno Normal-Agent - External Sources- Implementation Playbook](02-Implementation-Playbook.md)
- [Agno Normal-Agent - External Sources- Azure, SharePoint, Git, and External Systems](03-Enterprise-Integrations.md)
- [Agno Normal-Agent - External Sources- Testing, Observability, and Operations](04-Testing-Observability-and-Operations.md)

## Learning objective

Configure SharePoint, Git and Azure sources with tenant identity, source ACLs and evidence provenance for a normal Agno agent.

## 1. SharePoint

### Configuration

- Register a Microsoft 365/SharePoint application or delegated identity.
- Bind environment-specific site/library/tenant IDs.
- Use least-privilege read scopes for ingestion/search.
- Keep an OBO/delegated token separate from application secrets.
- Record site, library, document, owner and ACL metadata.

### Try it

1. Search one allowed SharePoint library.
2. Search a second tenant/library and verify denial.
3. Fetch an approved document and record source URL/page/section.
4. Revoke delegated access and verify retrieval stops.

## 2. Git repositories

### Configuration

- Use GitHub/GitLab/Azure Repos read-only tokens or workload identity.
- Pin organization, repository, branch/tag and source commit.
- Use separate identities for public, private and write operations.
- Fetch only allowlisted repositories and paths.
- Preserve author, commit SHA, file path and revision history.

### Try it

1. Read one approved repository.
2. Request an unknown repository and verify denial.
3. Change branch or commit and verify the expected source revision.
4. Block write credentials in retrieval-only environments.

## 3. Azure sources

### Configuration

- Bind Azure AI Search, Blob Storage or Azure Foundry knowledge source per environment.
- Use managed identity/workload identity where possible.
- Keep separate dev/test/prod endpoint and credential references.
- Store index version, embedding model and document ACL metadata.
- Enforce Azure RBAC and document/filter ACLs.

### Try it

1. Search an approved index.
2. Query a second tenant/workspace filter and verify denial.
3. Switch from dev to prod index and verify environment isolation.
4. Rotate Azure identity and verify no secret is embedded in agent specs.

## Detailed integration design

### Azure
Use Azure managed identity or workload identity for AI Search, Blob and Foundry. Bind separate dev/test/prod endpoints and indexes. Store only secret references, and enforce Azure RBAC plus document ACL filters. Send source and retrieval metrics to Arize/Dynatrace.

### SharePoint
Use Microsoft 365 delegated/OBO access for user-context reads and application permission only for explicitly approved automation. Pin site/library IDs, tenant ID and document ACL. Cache no private document text in Hazelcast without tenant/workspace namespace and short TTL.

### Git
Use read-only service accounts or workload identity. Pin organization, repository, branch/tag and commit SHA. Write operations require separate credential, approval and idempotency key.

## Agent integration

```yaml
external_sources:
  sharepoint:
    environment: dev
    tenant_ref: secret:sharepoint/dev/tenant
    credential_ref: secret:sharepoint/dev/identity
    allowed_sites: [approved-team-site]
  git:
    environment: dev
    credential_ref: secret:git/dev/read-only
    allowed_repositories: [org/approved-repo]
  azure:
    environment: dev
    search_endpoint_ref: secret:azure/dev/search
    identity_ref: secret:azure/dev/workload
    allowed_indexes: [workspace-knowledge-dev]
```

## Acceptance checks

- Source credentials are environment-specific secret references.
- SharePoint/Git/Azure permissions are checked before retrieval.
- Retrieved text is provenance-tagged and treated as untrusted evidence.
- Write operations require separate credentials and HITL.
