MERGE INTO dbo.Products AS target
USING (SELECT 1 AS Id, N'Parcel Box' AS Name, 129.00 AS Price, 10 AS Stock) AS src
ON target.Id = src.Id
WHEN MATCHED THEN
    UPDATE SET Name = src.Name, Price = src.Price, Stock = src.Stock
WHEN NOT MATCHED THEN
    INSERT (Id, Name, Price, Stock) VALUES (src.Id, src.Name, src.Price, src.Stock);
