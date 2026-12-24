-- Redis (shared cache-aside companion for PostgreSQL / SQL Server / MySQL / Oracle):
-- SET product:1 '{"id":1,"name":"Parcel Box","price":125.00}' EX 300
-- DEL product:1   -- call immediately after COMMIT on price/name update

-- PostgreSQL: Materialized view refresh for read-heavy dashboards
REFRESH MATERIALIZED VIEW CONCURRENTLY mv_daily_sales;
