-- Snowflake: Streams & Tasks for CDC-style incremental ingestion
CREATE OR REPLACE STREAM orders_stream ON TABLE fact_orders APPEND_ONLY = TRUE;

CREATE OR REPLACE TASK ingest_orders_task
    WAREHOUSE = COMPUTE_WH
    SCHEDULE = '5 MINUTE'
WHEN SYSTEM$STREAM_HAS_DATA('orders_stream')
AS
INSERT INTO analytics_order_summary (order_id, total_revenue)
SELECT order_id, SUM(quantity * unit_price)
FROM orders_stream
GROUP BY order_id;
