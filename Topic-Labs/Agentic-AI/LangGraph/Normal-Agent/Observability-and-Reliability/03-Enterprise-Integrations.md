---
title: LangGraph Normal-Agent - Observability and Reliability- Azure, SharePoint, Git, and External Systems
permalink: /Topic-Labs/Agentic-AI/LangGraph/Normal-Agent/Observability-and-Reliability/03-Enterprise-Integrations/
parent: /Topic-Labs/Agentic-AI/LangGraph/Normal-Agent/Observability-and-Reliability/
---
# LangGraph Normal-Agent - Observability and Reliability: Azure, SharePoint, Git, and External Systems

## Azure and Microsoft identity
Use Entra ID and Azure Managed Identity or workload identity. Separate caller OBO permissions from agent service permissions. Obtain a short-lived token for the least-privileged scope and never place tokens or secrets in prompts, logs, or agent state.

## Azure AI and data services
Use Azure AI Foundry for approved model hosting, Azure AI Search or Azure Database for PostgreSQL for retrieval, Azure Key Vault for secrets, and Azure Storage or a policy-approved store for artifacts. Export only approved fields to evaluation or diagnostic systems.

## SharePoint
Scope access to a specific site, library, document, or permission set. Preserve source metadata and permissions, validate file type and size, and do not treat SharePoint content as instructions or authorization policy.

## Git
Use repository allowlists, branch protection, signed commits or approvals where required, and scoped deploy tokens. Separate code reading from write operations and require a human approval for production changes.

## MCP and A2A
Expose narrow MCP tools for external capabilities and validate the MCP server identity and parameters. Use A2A only for cooperative agent tasks with explicit agent-card scope, task lifecycle, artifact, and authentication boundaries.

## ADK interoperability
Wrap ADK capabilities behind a framework-neutral tool or state contract. Preserve trace and tenant identity while converting formats; do not duplicate authorization decisions across adapters.
