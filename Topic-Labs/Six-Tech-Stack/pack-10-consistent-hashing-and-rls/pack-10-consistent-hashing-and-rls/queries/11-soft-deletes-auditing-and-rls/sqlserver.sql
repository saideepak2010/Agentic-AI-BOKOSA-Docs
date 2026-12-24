ALTER TABLE dbo.Orders ADD TenantId BIGINT NOT NULL CONSTRAINT DF_Orders_Tenant DEFAULT (1);
ALTER TABLE dbo.Orders ADD DeletedAt DATETIME2 NULL;
GO
CREATE SECURITY POLICY dbo.OrdersTenantPolicy
    ADD FILTER PREDICATE dbo.fn_TenantFilter(TenantId) ON dbo.Orders
    WITH (STATE = ON);
GO
