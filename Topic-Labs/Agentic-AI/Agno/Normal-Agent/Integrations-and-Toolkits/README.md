---
title: Agno Normal Agent - Integrations and Toolkits
permalink: /Topic-Labs/Agentic-AI/Agno/Normal-Agent/Integrations-and-Toolkits/
parent: /Topic-Labs/Agentic-AI/Agno/Normal-Agent/
---
# Agno Normal Agent - Integrations and Toolkits

## Documents

- [Agno Normal-Agent - Integrations and Toolkits- Architecture and Boundaries](01-Architecture-and-Boundaries.md)
- [Agno Normal-Agent - Integrations and Toolkits- Implementation Playbook](02-Implementation-Playbook.md)
- [Agno Normal-Agent - Integrations and Toolkits- Azure, SharePoint, Git, and External Systems](03-Enterprise-Integrations.md)
- [Agno Normal-Agent - Integrations and Toolkits- Testing, Observability, and Operations](04-Testing-Observability-and-Operations.md)

## Learning objective
Attach only reviewed model, retrieval and external toolkits to an Agno normal agent.

## Configuration steps
1. Register an approved model gateway and local fallback.
2. Add only required read/write tools.
3. Record toolkit version and credential reference.
4. Separate read-only and write-capable identities.
5. Add timeout, retry and circuit-breaker policy.
6. Require HITL for consequential toolkit calls.

## Detailed implementation

### Toolkit registry

Store toolkit ID, version, owner, environment, credential reference, risk level and approval status. Do not let a model select an unregistered toolkit.

### SharePoint and Git

Use SharePoint for approved internal documents and Git for source-controlled content. Separate read-only identities from write identities. Preserve source URL, repository/commit/path and ACL.

### Azure

Use Azure OpenAI/model gateways, Azure AI Search and Azure managed identity/workload identity where appropriate. Pin index/embedding/model revisions and environment endpoints.

### Reliability

Set timeout, retry, circuit breaker and idempotency policy per toolkit. Retry only read or explicitly replay-safe operations.

### Arize and Dynatrace

Arize evaluates tool-use correctness and groundedness. Dynatrace measures toolkit latency, errors, dependency health and cost. Attach tool and toolkit revision to both.

### Hazelcast

Cache read-only capability/source metadata or short-lived approved search candidates. Never cache authorization or secret values.

## Toolkit categories
- Model gateways: Azure, Bedrock or local Ollama.
- RAG: Azure AI Search, local vector DB or pgvector.
- Data: Snowflake/Oracle read-only connectors.
- Browser: Playwright.
- Comparison: CrewAI or AutoGen as an integration prototype only.

## Acceptance checks
- Toolkit API key is outside prompts/spec YAML.
- Tool retry does not replay writes.
- Model fallback does not silently change the artifact revision.
- External data returns citations/provenance.
- Tool names and schemas are allowlisted.
- Credentials use secret references.
- Write tool requires separate approval/HITL.
- Toolkit failure and fallback are traceable.
