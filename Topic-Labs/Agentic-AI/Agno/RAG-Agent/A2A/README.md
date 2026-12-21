---
title: Agno RAG Agent - A2A
permalink: /Topic-Labs/Agentic-AI/Agno/RAG-Agent/A2A/
parent: /Topic-Labs/Agentic-AI/Agno/RAG-Agent/
---
# Agno RAG Agent - A2A

## Documents

- [A2A Concepts and Agent Cards](01-A2A-Concepts-and-Agent-Cards.md)
- [A2A Task Lifecycle and Artifacts](02-Task-Lifecycle-and-Artifacts.md)
- [A2A Streaming and Events](03-Streaming-and-Events.md)
- [A2A Authentication and Trust](04-A2A-Authentication-and-Trust.md)

## Detailed implementation

Connect remote retrieval/reviewer agents through authenticated A2A tasks. The remote agent-card and task result are not authority for workspace or document access.

## Configuration

1. Allowlist remote agent card and endpoint.
2. Authenticate task caller and remote agent.
3. Submit workspace, RAG profile and source scope.
4. Store task/artifact IDs and source IDs.
5. Reapply tenant/document ACL locally.
6. Verify citations and groundedness before response.

## Azure/SharePoint/Git

For enterprise sources, the remote retrieval agent must receive only environment/workspace allowlisted source selectors. Azure AI Search, SharePoint and Git responses remain tagged with source, revision and ACL metadata.

## Arize and Dynatrace

Arize evaluates remote passage relevance and groundedness. Dynatrace measures remote task latency and failures. Correlate with local RAG run and artifact revision.

## Hazelcast

Cache only short-lived, authorized remote result metadata. Never cache document text or ACL decisions across tenant boundaries.

## Acceptance checks

- A2A artifact cannot widen retrieval ACL.
- Remote source citations are verifiable.
- Task replay is deduplicated.

## Steps
1. Configure remote retrieval/reviewer agent card allowlist.
2. Authenticate task submission and validate workspace scope.
3. Send source/query metadata, not secrets.
4. Store task and artifact IDs.
5. Reapply tenant ACL and citation validation to returned passages.
6. Stream terminal status and reject unknown artifacts.

## Acceptance
- Remote card is allowlisted.
- Remote evidence cannot widen ACL.
- Citations remain verifiable.
- A2A task IDs are linked to the RAG run.
