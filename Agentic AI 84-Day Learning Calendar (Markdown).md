# Agentic AI 84-Day Learning Calendar

**Track:** Beginner to advanced forward-deployed agent engineering
**Duration:** 12 weeks / 84 days
**Default cadence:** 90–150 minutes on weekdays and 2–3 hours on weekends
**Output:** A secure, observable, multi-tenant agent platform with a customer integration runbook

## Contents

- [How to use](#how-to-use)
- [Completion summary](#completion-summary)
- [Phase 1: Foundation](#phase-1-foundation-days-1-21)
- [Phase 2: Agents and orchestration](#phase-2-agents-and-orchestration-days-22-42)
- [Phase 3: RAG and integrations](#phase-3-rag-and-integrations-days-43-63)
- [Phase 4: Production and delivery](#phase-4-production-and-delivery-days-64-84)
- [Daily definition of done](#daily-definition-of-done)
- [Evidence folder](#evidence-folder)

## How to use

Start from Day 1. One parent topic may span several days. Mark child tasks in the HTML tracker. Do not advance if the acceptance check is red. The plan assumes no paid model subscription; use Ollama/LM Studio for experiments and approved hosted providers only for later integration labs.

The suggested dates below begin 2026-12-21. They can be shifted without changing the topic order.

## Completion summary

| Phase | Days | Focus | Evidence |
|---|---|---|---|
| Foundation | 1-21 | Python, FastAPI, Pydantic, LLM and prompt basics | Tests, API, local model adapter |
| Agent and orchestration | 22-42 | Agno, LangGraph, tools, teams, HITL | Working agent and resumed approval run |
| RAG and integrations | 43-63 | RAG, MCP, external sources, databases, guardrails | Grounded citations and safe tool gateway |
| Production and delivery | 64-84 | Docker, Kubernetes, GitOps, observability, eval, handover | Deployable vertical slice and runbook |

## Phase 1: Foundation (Days 1-21)

### Week 1 — Python and development environment

| Date | Day | Parent topic | Child activities | Acceptance check |
|---|---:|---|---|---|
| 2026-12-21 | 1 | Python setup | Install Python/VS Code; create `.venv`; verify pip and pytest | Reproducible environment |
| 2026-12-22 | 2 | Python types | Add annotations, dataclasses, Protocol and Literal | Passing type-focused examples |
| 2026-12-23 | 3 | Async Python | Practice asyncio tasks and timeouts | No unbounded coroutine |
| 2026-12-24 | 4 | Context managers | Build file/HTTP/db context examples | Resources always close |
| 2026-12-25 | 5 | Generators and decorators | Implement generator and retry decorator | Unit tests pass |
| 2026-12-26 | 6 | Logging and configuration | Add structured logs and environment settings | No secret in logs |
| 2026-12-27 | 7 | Week review | Run exercises and record failure modes | Foundation checklist complete |

### Week 2 — FastAPI and Pydantic

| Date | Day | Parent topic | Child activities | Acceptance check |
|---|---:|---|---|---|
| 2026-12-28 | 8 | FastAPI routing | Create health and workspace endpoints | OpenAPI generated |
| 2026-12-29 | 9 | Pydantic validation | Create workspace/agent schemas | Invalid input returns 422 |
| 2026-12-30 | 10 | Dependency injection | Add caller and database dependencies | Dependencies isolated in tests |
| 2026-12-31 | 11 | Async HTTP and timeouts | Add bounded provider/database calls | Timeout and fallback tested |
| 2027-01-01 | 12 | Testing | Add TestClient and pytest fixtures | 3 or more tests pass |
| 2027-01-02 | 13 | Security boundaries | Add auth placeholders and tenant checks | Cross-tenant test denied |
| 2027-01-03 | 14 | Week review | Refactor starter into modules | API is runnable from README |

### Week 3 — LLM and prompt foundations

| Date | Day | Parent topic | Child activities | Acceptance check |
|---|---:|---|---|---|
| 2027-01-04 | 15 | LLM fundamentals | Study tokens, embeddings, temperature and context | Explain trade-offs |
| 2027-01-05 | 16 | Structured output | Add Pydantic response parsing and retry | Invalid model output rejected |
| 2027-01-06 | 17 | System prompts | Separate role, persona and task policy | Prompt tests pass |
| 2027-01-07 | 18 | Prompt versioning | Create immutable prompt revisions | Draft/published versions exist |
| 2027-01-08 | 19 | Context budgets | Set model/context limits and truncation policy | Oversize input handled |
| 2027-01-09 | 20 | Injection defenses | Add document/user instruction separation | Prompt test suite passes |
| 2027-01-10 | 21 | Local model lab | Run Ollama or LM Studio with no provider account | Same prompt works locally |

## Phase 2: Agents and orchestration (Days 22-42)

### Week 4 — Agno agent

| Date | Day | Parent topic | Child activities | Acceptance check |
|---|---:|---|---|---|
| 2027-01-11 | 22 | Agno setup | Create agent, model and instructions | Agent starts |
| 2027-01-12 | 23 | Agent tools | Add read-only calculator/document lookup | Tool is schema-valid |
| 2027-01-13 | 24 | Sessions | Add session/run identity | Runs are retrievable |
| 2027-01-14 | 25 | PostgreSQL storage | Configure Agno database | Records persist after restart |
| 2027-01-15 | 26 | Memory and learning | Configure user-scoped memory | Cross-user memory denied |
| 2027-01-16 | 27 | Agent integration test | Test run, retry and timeout | Automated test passes |
| 2027-01-17 | 28 | Agent review | Audit logs and trace fields | Trace identifies tool calls |

### Week 5 — LangGraph fundamentals

| Date | Day | Parent topic | Child activities | Acceptance check |
|---|---:|---|---|---|
| 2027-01-18 | 29 | StateGraph | Create typed state and nodes | Graph state is predictable |
| 2027-01-19 | 30 | Edges and routing | Add conditional edges | Invalid branch blocked |
| 2027-01-20 | 31 | Reducers | Merge parallel branch evidence | No lost parallel updates |
| 2027-01-21 | 32 | Subgraphs | Reuse an approval subgraph | Subgraph resumes correctly |
| 2027-01-22 | 33 | Memory vs Store | Compare thread state and long-term state | Data scope documented |
| 2027-01-23 | 34 | SQLite checkpoints | Pause and resume locally | Restart test passes |
| 2027-01-24 | 35 | LangGraph review | Test replay and invalid state | Node and state tests pass |

### Week 6 — Teams, tools and HITL

| Date | Day | Parent topic | Child activities | Acceptance check |
|---|---:|---|---|---|
| 2027-01-25 | 36 | Agno teams | Create researcher/reviewer | Delegation is auditable |
| 2027-01-26 | 37 | Agno workflows | Convert to deterministic pipeline | Order cannot change silently |
| 2027-01-27 | 38 | Tool security | Add read/write/admin tool levels | Admin tool denied |
| 2027-01-28 | 39 | HITL approval | Add typed interrupt and resume | Pause/resume is durable |
| 2027-01-29 | 40 | Idempotency | Add replay-safe write key | Replay creates one effect |
| 2027-01-30 | 41 | MCP tool | Publish/consume one MCP tool | Tool schema discovered |
| 2027-01-31 | 42 | Phase review | End-to-end agent approval test | Run is complete and traceable |

## Phase 3: RAG and integrations (Days 43-63)

### Week 7 — RAG ingestion and chunking

| Date | Day | Parent topic | Child activities | Acceptance check |
|---|---:|---|---|---|
| 2027-02-01 | 43 | Source ingestion | Record source, owner and ACL metadata | Provenance complete |
| 2027-02-02 | 44 | Parsing/OCR | Extract PDF/text tables | Scan failure is handled |
| 2027-02-03 | 45 | Fixed-size baseline | Chunk one labeled corpus | Baseline metrics recorded |
| 2027-02-04 | 46 | Heading-aware chunks | Preserve sections and titles | Recall improves or is measured |
| 2027-02-05 | 47 | Table/page chunks | Add structured context | Table meaning is preserved |
| 2027-02-06 | 48 | Embeddings | Pin model and vector dimensions | Reindex strategy documented |
| 2027-02-07 | 49 | Indexing review | Test delete/reindex/refresh | Stale chunk removed |

### Week 8 — Search and reranking

| Date | Day | Parent topic | Child activities | Acceptance check |
|---|---:|---|---|---|
| 2027-02-08 | 50 | Lexical search | Add BM25/exact identifiers | Exact query passes |
| 2027-02-09 | 51 | Vector search | Compare semantic recall | MRR/nDCG is recorded |
| 2027-02-10 | 52 | Hybrid search | Merge lexical/vector candidates | Fusion result is stable |
| 2027-02-11 | 53 | Query rewrite | Generate controlled query variants | No extra external scope |
| 2027-02-12 | 54 | Reranking | Rerank authorized candidates only | Precision improves |
| 2027-02-13 | 55 | Citation verification | Verify cited passage exists | Unsupported citation blocked |
| 2027-02-14 | 56 | RAG review | Run tenant leakage test | Cross-tenant result denied |

### Week 9 — Enterprise integrations

| Date | Day | Parent topic | Child activities | Acceptance check |
|---|---:|---|---|---|
| 2027-02-15 | 57 | RBAC | Implement workspace roles/scopes | Matrix tests pass |
| 2027-02-16 | 58 | Spec versioning | Add immutable revisions | Publish/rollback tested |
| 2027-02-17 | 59 | Workspace databases | Bind Agno and LangGraph stores | Store isolation verified |
| 2027-02-18 | 60 | MCP gateway | Configure server allowlist/OAuth | Unlisted tool denied |
| 2027-02-19 | 61 | External sources | Add allowlisted source registry | SSRF and domain tests pass |
| 2027-02-20 | 62 | Guardrails | Add PII/injection/output checks | Adversarial suite passes |
| 2027-02-21 | 63 | Integration review | Run end-to-end workspace test | Evidence links complete |

## Phase 4: Production and delivery (Days 64-84)

### Week 10 — Containers and deployment

| Date | Day | Parent topic | Child activities | Acceptance check |
|---|---:|---|---|---|
| 2027-02-22 | 64 | Docker | Build API/worker images | Non-root and pinned |
| 2027-02-23 | 65 | Compose | Add database/cache/observability | Local stack starts |
| 2027-02-24 | 66 | Kubernetes | Create deployment and service | Readiness works |
| 2027-02-25 | 67 | Ingress and secrets | Configure approved ingress/secret refs | No secret in YAML |
| 2027-02-26 | 68 | HPA and policies | Configure limits and network policy | Resource test passes |
| 2027-02-27 | 69 | Backup/restore | Test database and volume recovery | Restore checklist passes |
| 2027-02-28 | 70 | Container review | Scan image and SBOM | Critical findings resolved |

### Week 11 — GitOps, observability and evaluation

| Date | Day | Parent topic | Child activities | Acceptance check |
|---|---:|---|---|---|
| 2027-03-01 | 71 | Helm/Kustomize | Create environment manifests | Config is reviewable |
| 2027-03-02 | 72 | Argo CD | Sync dev environment | Rollback tested |
| 2027-03-03 | 73 | OpenTelemetry | Add spans and context propagation | Agent/tool/db trace links |
| 2027-03-04 | 74 | Metrics/SLO | Set latency/error/cost measures | Dashboard is visible |
| 2027-03-05 | 75 | Evaluation | Create golden dataset | Quality gates pass |
| 2027-03-06 | 76 | Playwright | Add UI/API/agent smoke tests | Failure trace saved |
| 2027-03-07 | 77 | Reliability | Add queue, retries and DLQ lab | No duplicate side effect |

### Week 12 — Forward-deployed capstone

| Date | Day | Parent topic | Child activities | Acceptance check |
|---|---:|---|---|---|
| 2027-03-08 | 78 | Discovery | Document user, workflow and data needs | Discovery record approved |
| 2027-03-09 | 79 | Architecture review | Create threat model and sequence | Risks assigned |
| 2027-03-10 | 80 | Vertical slice | Deliver one workspace/RAG/tool flow | Acceptance test passes |
| 2027-03-11 | 81 | Customer controls | Validate RBAC, HITL and audit | Control evidence complete |
| 2027-03-12 | 82 | Operations | Create incident, backup and rollback runbooks | Runbooks peer-reviewed |
| 2027-03-13 | 83 | Demo/rehearsal | Run a timed demo and failure drill | Demo and rollback pass |
| 2027-03-14 | 84 | Handover | Deliver README, dashboard, backlog and support model | Customer-ready package |

## Daily definition of done

- [ ] Learning activity completed.
- [ ] Code committed or saved.
- [ ] Unit/integration test added.
- [ ] Security/tenant test added where relevant.
- [ ] Evidence and date recorded.
- [ ] Blocker, decision and next step documented.
- [ ] Interactive HTML tracker updated.

## Evidence folder

```text
evidence/
  day-01/
  day-02/
  ...
  day-84/
```

Each evidence folder should contain logs, screenshots, test output, trace links or a short markdown summary. Do not save credentials or private customer data in the evidence folder.
