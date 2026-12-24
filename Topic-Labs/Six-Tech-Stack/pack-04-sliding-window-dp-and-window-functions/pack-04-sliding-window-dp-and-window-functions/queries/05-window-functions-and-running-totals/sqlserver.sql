SELECT Id, ProductId, Quantity, UnitPrice,
       SUM(Quantity * UnitPrice) OVER (
           PARTITION BY ProductId
           ORDER BY CreatedAt, Id
           ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW
       ) AS RunningRevenue
FROM dbo.Orders
ORDER BY ProductId, CreatedAt, Id;
