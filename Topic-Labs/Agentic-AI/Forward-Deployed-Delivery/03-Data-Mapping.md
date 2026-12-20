# Forward-Deployed Delivery - Data Mapping

## Learning objective
Map permitted data, ownership, schemas, ACLs and provenance for agent/RAG usage.

## Steps
1. Inventory source systems and document owners.
2. Classify PII, confidential and regulated data.
3. Map field-level schema and retention.
4. Define document/source ACL and tenant scope.
5. Define deletion and reindex behavior.
6. Record source timestamp and provenance.

## Acceptance checks
- A source cannot be retrieved outside its tenant/workspace ACL.
- PII handling and masking are documented.
- Data residency rules are testable.
