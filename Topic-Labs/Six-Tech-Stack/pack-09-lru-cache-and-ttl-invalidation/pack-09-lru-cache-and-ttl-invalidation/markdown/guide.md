# Pack 09: LRU Cache & TTL Invalidation

## 1. LRU Cache (O(1) GET / PUT)
Combines a **Hash Map** (instant lookup) with a **Doubly Linked List / Ordered Map** (instant MRU promotion and LRU eviction).

![LRU Cache](../assets/flowcharts/fc-17-lru-cache.png)

## 2. Cache-Aside & TTL Across All 7 Databases
- **Never cache authoritative checkout stock** — always verify `stock >= qty` in the transactional DB.
- **PostgreSQL:** Materialized views (`REFRESH CONCURRENTLY`) + Redis.
- **MySQL 8.0:** Query cache removed; use Redis/Memcached.
- **Oracle:** `/*+ RESULT_CACHE */` hint.
- **Snowflake:** Automatic 24h micro-partition result cache.
- **MongoDB:** Native TTL index (`expireAfterSeconds: 0`).
- **Firebase Firestore:** TTL policy on a Timestamp field (`expireAt`).

![Cache-Aside TTL](../assets/flowcharts/fc-18-cache-aside-ttl.png)
