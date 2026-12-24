# Pack 08: Circuit Breaker & Atomic Upsert / MERGE

## 1. Circuit Breaker State Machine
Prevents cascading failures when a downstream service (payment, carrier API) degrades by failing fast while **OPEN** and probing gently in **HALF-OPEN**.

![Circuit Breaker](../assets/flowcharts/fc-15-circuit-breaker.png)

## 2. Atomic Upsert / MERGE Across All 7 Databases
- **PostgreSQL:** `INSERT ... ON CONFLICT (id) DO UPDATE`.
- **SQL Server / Oracle / Snowflake:** `MERGE INTO ... WHEN MATCHED / WHEN NOT MATCHED`.
- **MySQL 8.0.20+:** `INSERT ... AS new_row ON DUPLICATE KEY UPDATE`.
- **MongoDB:** `updateOne(..., { upsert: true })`.
- **Firebase Firestore:** `setDoc(ref, data, { merge: true })`.

![Upsert / MERGE](../assets/flowcharts/fc-16-upsert-merge.png)
