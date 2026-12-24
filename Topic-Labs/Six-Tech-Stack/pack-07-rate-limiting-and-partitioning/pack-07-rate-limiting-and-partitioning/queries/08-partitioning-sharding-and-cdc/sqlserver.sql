-- SQL Server: Partition function/scheme + Change Data Capture enablement
CREATE PARTITION FUNCTION PF_OrdersMonth (DATETIME2)
AS RANGE RIGHT FOR VALUES ('2026-12-01', '2027-01-01');
GO
EXEC sys.sp_cdc_enable_table
    @source_schema = N'dbo',
    @source_name = N'Orders',
    @role_name = NULL,
    @supports_net_changes = 1;
GO
