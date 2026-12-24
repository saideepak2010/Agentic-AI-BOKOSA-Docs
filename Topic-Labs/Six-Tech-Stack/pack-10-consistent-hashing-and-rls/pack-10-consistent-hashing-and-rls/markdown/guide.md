# Pack 10: Consistent Hashing & Multi-Tenant RLS / Auditing

## 1. Consistent Hashing Ring — O(log V)
Virtual nodes distribute keys evenly across shards and minimize key movement (~1/K) when nodes join or leave.

![Consistent Hashing](../assets/flowcharts/fc-19-consistent-hashing.png)

## 2. Soft Deletes, Auditing & Row-Level Security Across All 7 Databases
- **PostgreSQL:** Native `ENABLE ROW LEVEL SECURITY` + partial index (`WHERE deleted_at IS NULL`).
- **SQL Server:** Security Policy filter predicates.
- **MySQL:** Application/service tenant scoping + append-only `audit_log`.
- **Oracle:** VPD (`DBMS_RLS`).
- **Snowflake:** `ROW ACCESS POLICY`.
- **MongoDB:** `partialFilterExpression` indexes + `audit_log`.
- **Firebase Firestore:** Security Rules + `writeBatch` audit records.

![Soft Delete and RLS](../assets/flowcharts/fc-20-soft-delete-rls.png)
