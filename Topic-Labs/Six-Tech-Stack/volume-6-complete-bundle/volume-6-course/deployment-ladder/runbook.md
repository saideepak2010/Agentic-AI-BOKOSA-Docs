# 14-Stage Deployment Runbook

| Stage | Environment | Verification Command / Check | Cost Note |
| :--- | :--- | :--- | :--- |
| 1. Local (no containers) | Workstation | Run API + unit tests directly | Free |
| 2. Docker | Local | `docker build` + health check | Free |
| 3. Docker Compose | Local | `docker compose up -d` + DB seed | Free |
| 4. Local K8s | kind / k3d | `kubectl get pods` + readiness probe | Free |
| 5. Helm | Local / CI | `helm lint` + `helm upgrade --install` | Free |
| 6. Terraform | Cloud | `terraform plan` (review before apply) | Paid cloud |
| 7. GitHub Actions | CI | Build, test, image scan, push tag | Free tier / paid runners |
| 8. Argo CD | GitOps | Verify `Synced` & `Healthy` app status | Free / cluster compute |
| 9. Cloud K8s | AKS/EKS/GKE | Ingress TLS + smoke tests | Paid cloud |
| 10. Observability | Cluster | OTel traces, Prometheus metrics, Grafana | Paid / self-hosted |
| 11. Security | Cluster | OIDC check, NetworkPolicy, RBAC | Free / KMS cost |
| 12. Autoscaling | Cluster | HPA / KEDA scale-up & scale-down test | Paid cloud |
| 13. Rollback & DR | Cluster | `helm rollback` + DB restore drill | Paid cloud |
| 14. Incidents | On-call | 5-min triage: symptom, evidence, fix | Drill |
