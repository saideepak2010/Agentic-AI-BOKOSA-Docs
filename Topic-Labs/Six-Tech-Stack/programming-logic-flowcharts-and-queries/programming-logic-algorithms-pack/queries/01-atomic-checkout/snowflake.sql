-- Snowflake is OLAP (not OLTP row-locking). Deduplicate ingested order events:
SELECT * FROM fact_orders
QUALIFY ROW_NUMBER() OVER (PARTITION BY idempotency_key ORDER BY created_at DESC) = 1;
