---
title: Agno Workflow - Agent Type and ADK Mapping
permalink: /Topic-Labs/Agentic-AI/Agno/Workflows/Agent-Type-and-ADK/
parent: /Topic-Labs/Agentic-AI/Agno/Workflows/
---
# Agno Workflow - Agent Type and ADK Mapping

## Documents

- [Agno Workflows - Agent Type and ADK- Architecture and Boundaries](01-Architecture-and-Boundaries.md)
- [Agno Workflows - Agent Type and ADK- Implementation Playbook](02-Implementation-Playbook.md)
- [Agno Workflows - Agent Type and ADK- Azure, SharePoint, Git, and External Systems](03-Enterprise-Integrations.md)
- [Agno Workflows - Agent Type and ADK- Testing, Observability, and Operations](04-Testing-Observability-and-Operations.md)

A workflow defines deterministic step order. ADK-style agents may be steps, but the workflow is the authority for routing, retry, approval and side effects.

## Agent type

This is a **workflow**: deterministic steps, conditions and HITL gates control execution.

## Configuration
1. Give each workflow step a named role and skill.
2. Register remote ADK/A2A components as typed task nodes.
3. Validate agent card and caller identity.
4. Keep routing and write approval in workflow policy.
5. Store workflow/remote-agent revision and task IDs.

## Acceptance
- ADK output cannot change workflow route without a policy predicate.
- Remote agent cannot approve its own action.
- Replay remains bound to workflow revision.

## Runtime implementation detail

ADK-style agents are typed workflow steps. The workflow controls routing, retry, approval and side effects. Azure identity and sources require environment-specific bindings. MCP/A2A calls use approved task IDs and audit records.

Send workflow quality to Arize and queue/service/runtime telemetry to Dynatrace. Hazelcast may cache status/rate limits only; durable workflow state and approvals remain in the approved database/checkpoint store.
