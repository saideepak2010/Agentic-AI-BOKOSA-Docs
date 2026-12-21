---
title: LangGraph Workflow - Agent Type and ADK Mapping
permalink: /Topic-Labs/Agentic-AI/LangGraph/Workflows/Agent-Type-and-ADK/
parent: /Topic-Labs/Agentic-AI/LangGraph/Workflows/
---
# LangGraph Workflow - Agent Type and ADK Mapping

## Documents

- [LangGraph Workflows - Agent Type and ADK- Architecture and Boundaries](01-Architecture-and-Boundaries.md)
- [LangGraph Workflows - Agent Type and ADK- Implementation Playbook](02-Implementation-Playbook.md)
- [LangGraph Workflows - Agent Type and ADK- Azure, SharePoint, Git, and External Systems](03-Enterprise-Integrations.md)
- [LangGraph Workflows - Agent Type and ADK- Testing, Observability, and Operations](04-Testing-Observability-and-Operations.md)

## Agent type
This is a **workflow** with explicit nodes, conditional edges and interrupt/HITL gates.

## ADK mapping
Wrap an ADK-style external agent in a task node. The workflow is authoritative for routing and writes.

### Azure/SharePoint/Git
If the ADK agent accesses external sources, bind Azure/SharePoint/Git identities and source ACL per environment. Remote output remains provenance-tagged evidence.

### Arize and Dynatrace
Arize evaluates workflow artifact quality and routing. Dynatrace traces ADK task latency, pod/dependency health and failures.

### Hazelcast
Cache only approved ADK capability metadata. Never cache authorization or secret values.

## Acceptance checks
- ADK cannot approve or escalate itself.
- Remote output cannot change route without policy.
- Task and artifact IDs survive replay/checkpoint.
