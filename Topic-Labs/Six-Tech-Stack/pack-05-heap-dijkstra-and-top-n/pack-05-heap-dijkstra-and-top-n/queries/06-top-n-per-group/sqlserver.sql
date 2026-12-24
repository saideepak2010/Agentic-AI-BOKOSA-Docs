WITH Ranked AS (
    SELECT Id, ProductId, (Quantity * UnitPrice) AS Revenue,
           ROW_NUMBER() OVER (PARTITION BY ProductId ORDER BY (Quantity * UnitPrice) DESC, Id DESC) AS rn
    FROM dbo.Orders
)
SELECT Id, ProductId, Revenue FROM Ranked WHERE rn <= 3;
