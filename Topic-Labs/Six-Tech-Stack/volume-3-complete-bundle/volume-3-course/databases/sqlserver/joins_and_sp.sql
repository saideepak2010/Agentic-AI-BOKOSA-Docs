-- SQL Server (T-SQL): Order + Product JOIN
SELECT o.Id AS OrderId, p.Name AS ProductName, o.Quantity, o.UnitPrice,
       (o.Quantity * o.UnitPrice) AS LineTotal
FROM dbo.Orders o
INNER JOIN dbo.Products p ON p.Id = o.ProductId
WHERE o.Id = 1;
