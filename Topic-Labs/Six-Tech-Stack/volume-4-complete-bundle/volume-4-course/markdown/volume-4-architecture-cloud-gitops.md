# Volume 4: Levels 9–12 — Architecture, Distributed Systems, Cloud & GitOps

## Level 9: Software Architecture
- **Layered / Clean / Hexagonal / Onion:** Keep domain rules independent of HTTP, SQL, and message brokers.
- **Modular Monolith vs. Microservices:** Start modular; split only around stable bounded contexts.

## Level 10: Distributed Systems
- **Transactional Outbox:** Persist the order and outbox event in a single local DB transaction.
- **Saga Pattern:** Replace cross-service 2PC with idempotent steps and compensating actions (e.g., refund payment if stock reservation fails).

![Outbox and Saga](../assets/illustrations/fig-01-outbox-saga.png)

## Level 11–12: Cloud, DevOps & GitOps
- **Infrastructure as Code:** Terraform modules for AKS / EKS / GKE, networking, and managed databases.
- **CI/CD & GitOps:** GitHub Actions builds, tests, and pushes immutable container tags; Argo CD reconciles cluster state with Git.

![GitOps Pipeline](../assets/illustrations/fig-02-gitops-pipeline.png)
