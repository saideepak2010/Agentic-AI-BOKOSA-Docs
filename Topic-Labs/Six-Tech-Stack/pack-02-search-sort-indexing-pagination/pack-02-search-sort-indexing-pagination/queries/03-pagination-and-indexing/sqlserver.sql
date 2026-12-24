CREATE INDEX IX_Orders_CreatedId ON dbo.Orders (CreatedAt DESC, Id DESC);

-- Keyset pagination (T-SQL)
SELECT TOP (20) Id, ProductId, Quantity, UnitPrice, CreatedAt
FROM dbo.Orders
WHERE CreatedAt < @CursorTs OR (CreatedAt = @CursorTs AND Id < @CursorId)
ORDER BY CreatedAt DESC, Id DESC;
