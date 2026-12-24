-- Snowflake: Row Access Policy + append-only audit history
CREATE OR REPLACE ROW ACCESS POLICY tenant_policy AS (tenant_id NUMBER) RETURNS BOOLEAN ->
    CURRENT_ROLE() IN ('ADMIN_ROLE') OR tenant_id = TO_NUMBER(CURRENT_SESSION());

ALTER TABLE fact_orders ADD ROW ACCESS POLICY tenant_policy ON (tenant_id);
