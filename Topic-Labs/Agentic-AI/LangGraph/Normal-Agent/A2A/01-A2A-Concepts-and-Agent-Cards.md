---
title: A2A Concepts and Agent Cards
permalink: /Topic-Labs/Agentic-AI/LangGraph/Normal-Agent/A2A/01-A2A-Concepts-and-Agent-Cards/
parent: /Topic-Labs/Agentic-AI/LangGraph/Normal-Agent/A2A/
---
# A2A Concepts and Agent Cards

## Concepts

A2A connects independently deployed agents. An agent card describes identity, capabilities and endpoints. It is metadata and must be authenticated and reviewed before trust.

## Example agent card fields

```json
{
  "name": "Document Reviewer",
  "description": "Reviews documents and cites evidence",
  "url": "https://agents.example.com/reviewer",
  "capabilities": {"streaming": true},
  "authentication": {"schemes": ["bearer"]}
}
```

## Acceptance checks

- Card origin is pinned or signed where available.
- Endpoint is allowlisted.
- Capability descriptions are reviewed.
- Card discovery is not authorization.

## References

- [A2A specification](https://a2a-protocol.org/latest/specification/)
- [A2A protocol](https://a2a-protocol.org/)
- [Video search](https://www.youtube.com/results?search_query=A2A+protocol+agent+card+tutorial)
