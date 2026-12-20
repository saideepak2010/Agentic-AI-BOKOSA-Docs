---
title: LangGraph RAG Workflow
permalink: /Topic-Labs/Agentic-AI/LangGraph/Overview/07-RAG-Workflow/
parent: /Topic-Labs/Agentic-AI/LangGraph/Overview/
---
# LangGraph RAG Workflow

## Concepts

Model a RAG pipeline as bounded graph stages rather than one hidden prompt. Retrieval, authorization and reranking remain application decisions.

## Example

```text
Input validation
  -> source/ACL selection
  -> query rewrite
  -> lexical + vector retrieval
  -> candidate merge
  -> authorization recheck
  -> rerank
  -> sufficiency check
  -> generate with citations
  -> groundedness check
```

## Acceptance checks

- Cross-tenant passages are denied.
- Candidate count and final context are bounded.
- Reranker sees authorized passages only.
- Unsupported claims do not pass.

## References

- [LangGraph agentic RAG](https://docs.langchain.com/oss/python/langgraph/agentic-rag)
- [LangChain retrieval](https://docs.langchain.com/oss/python/langchain/retrieval)
- [Video search](https://www.youtube.com/results?search_query=LangGraph+RAG+tutorial)
