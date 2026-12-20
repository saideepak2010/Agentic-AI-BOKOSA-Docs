---
title: Agno Teams
permalink: /Topic-Labs/Agentic-AI/Agno/Overview/04-Teams/
parent: /Topic-Labs/Agentic-AI/Agno/Overview/
---
# Agno Teams

## Concepts

Teams support model-directed delegation among named agents. Use teams only when dynamic coordination is more useful than a fixed workflow.

## Example

```python
from agno.agent import Agent

researcher = Agent(name="Researcher", instructions="Collect and summarize evidence")
reviewer = Agent(name="Reviewer", instructions="Verify claims and citations")

# Register both through the current Team API in the installed SDK version.
```

## Acceptance checks

- Delegation is logged.
- Members receive only necessary context.
- Reviewer can reject unsupported claims.
- Team run is associated with workspace/user identity.

## References

- [Agno workflows and teams](https://docs.agno.com/features/workflows)
- [Agno overview](https://docs.agno.com/)
- [Video search](https://www.youtube.com/results?search_query=Agno+teams+tutorial)
