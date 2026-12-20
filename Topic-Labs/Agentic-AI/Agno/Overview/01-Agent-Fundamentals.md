---
title: Agno Agent Fundamentals
permalink: /Topic-Labs/Agentic-AI/Agno/Overview/01-Agent-Fundamentals/
parent: /Topic-Labs/Agentic-AI/Agno/Overview/
---
# Agno Agent Fundamentals

## Concepts

An Agent combines model, instructions, tools, memory, sessions and knowledge. The Agent API executes the component but application authorization remains separate.

## Example

```python
from agno.agent import Agent

agent = Agent(
    name="Evidence Assistant",
    instructions="Use supplied evidence only. Cite sources and abstain when evidence is missing.",
)

print(agent.name)
```

## Try it

Install the provider setup required by the current Agno SDK. For a no-paid-model learning path, use an approved local provider adapter where supported; verify current SDK APIs before running.

## Acceptance checks

- Agent has stable ID/name.
- Instructions are versioned.
- Model key is declared, not embedded in a prompt.
- Tool and data access remain authorized separately.

## References

- [Agno overview](https://docs.agno.com/)
- [Agno SDK](https://docs.agno.com/features/sdk/overview)
- [Video search](https://www.youtube.com/results?search_query=Agno+agent+tutorial)
