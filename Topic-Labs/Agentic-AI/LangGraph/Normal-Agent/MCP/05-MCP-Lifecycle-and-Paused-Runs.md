---
title: MCP Lifecycle and Paused Runs
permalink: /Topic-Labs/Agentic-AI/LangGraph/Normal-Agent/MCP/05-MCP-Lifecycle-and-Paused-Runs/
parent: /Topic-Labs/Agentic-AI/LangGraph/Normal-Agent/MCP/
---
# MCP Lifecycle and Paused Runs

## Concepts

MCP clients may start, continue or cancel agent runs. Lifecycle operations need original run/session/component identity and ownership checks.

## Example

```text
run_agent
  -> PAUSED
  -> inspect requirements
  -> collect approval/input
  -> continue_run
  -> verify original run/session/workspace
  -> complete or cancel
```

## Acceptance checks

- Continue cannot change component or workspace.
- Cancel cannot cancel another user's run.
- Replay does not duplicate a write.
- Access revocation during pause is enforced.

## References

- [Agno MCP lifecycle tools](https://docs.agno.com/features/mcp-server)
- [LangGraph interrupts](https://docs.langchain.com/oss/python/langgraph/interrupts)
- [Video search](https://www.youtube.com/results?search_query=MCP+paused+agent+run+continue+tutorial)
