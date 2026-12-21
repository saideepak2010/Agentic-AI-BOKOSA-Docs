---
title: Agno Normal Agent - Memory and Persona
permalink: /Topic-Labs/Agentic-AI/Agno/Normal-Agent/Memory-and-Persona/
parent: /Topic-Labs/Agentic-AI/Agno/Normal-Agent/
---
# Agno Normal Agent - Memory and Persona

## Documents

- [Agno Normal-Agent - Memory and Persona- Architecture and Boundaries](01-Architecture-and-Boundaries.md)
- [Agno Normal-Agent - Memory and Persona- Implementation Playbook](02-Implementation-Playbook.md)
- [Agno Normal-Agent - Memory and Persona- Azure, SharePoint, Git, and External Systems](03-Enterprise-Integrations.md)
- [Agno Normal-Agent - Memory and Persona- Testing, Observability, and Operations](04-Testing-Observability-and-Operations.md)

## Learning objective
Configure stable persona, goals and skills without allowing memory to widen authorization.

## Configuration steps
1. Store persona and goals in versioned agent spec.
2. Store skills in a reviewed skill registry.
3. Choose thread, user or shared memory scope.
4. Apply tenant and namespace isolation.
5. Record memory retention/deletion policy.
6. Never include private memory in prompts for another user.

## Detailed implementation

### Persona and prompt version

Store persona, goals and system prompt as immutable agent skill/prompt revisions. Persona affects language style, not authorization or data scope.

### Memory types

- Thread/session memory: recent conversation state.
- User memory: approved preference facts for one user.
- Shared namespace memory: workspace facts explicitly approved for sharing.
- Learning memory: derived facts requiring review and retention policy.

### Databases and Azure

Persist memory in the approved Agno/database resource per environment. Use Azure-managed PostgreSQL or Key Vault-backed credentials where appropriate.

### Hazelcast

Hazelcast may cache short-lived resolved memory/lookup metadata, but private memory must remain in the source database and never cross tenant/workspace boundaries.

### Arize and Dynatrace

Arize evaluates whether memory improves relevance and whether private memory is accidentally exposed. Dynatrace monitors memory-store latency/errors and pod/resource health.

## Try it
1. Set a user preference.
2. Run as the same user in another session.
3. Run as another user.
4. Delete memory and verify the answer changes.

## Acceptance checks
- Persona does not grant tools or data.
- Private memory is user-scoped.
- Shared memory is explicitly namespace-scoped.
- Memory write and deletion are auditable.
- Private memory is user/tenant scoped.
- Shared namespace is explicit.
- Memory deletion and retention are tested.
- Memory cannot grant tools or database scopes.
