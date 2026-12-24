-- Snowflake: Result cache (24h default) automatically reuses identical query results
-- until underlying micro-partitions change
SELECT product_id, name, price FROM dim_products WHERE product_id = 1;
