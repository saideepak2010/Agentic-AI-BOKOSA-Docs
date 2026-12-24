# Pack 07: Token Bucket Rate Limiting, Partitioning, Sharding & CDC

## 1. Token Bucket Rate Limiter — O(1)
Refills tokens smoothly over elapsed time up to a burst `capacity`. In multi-instance deployments, execute the check-and-decrement atomically in Redis (Lua) or at the API gateway.

![Token Bucket Flowchart](../assets/flowcharts/fc-13-token-bucket.png)

## 2. Partitioning, Sharding & CDC Across All 7 Databases
- **PostgreSQL / SQL Server / MySQL / Oracle:** Range/interval partitioning for partition pruning and archival.
- **Snowflake:** Streams & Tasks for incremental CDC ingestion.
- **MongoDB:** Hashed sharding + Change Streams.
- **Firebase Firestore:** Sharded counters + Eventarc/Functions triggers (no native SQL partitioning).

![Partitioning and CDC](../assets/flowcharts/fc-14-partitioning-cdc.png)
