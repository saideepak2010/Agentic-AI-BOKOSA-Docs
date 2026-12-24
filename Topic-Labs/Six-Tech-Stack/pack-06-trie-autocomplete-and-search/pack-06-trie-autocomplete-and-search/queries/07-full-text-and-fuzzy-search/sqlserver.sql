-- SQL Server (T-SQL): Full-Text Search (requires FULLTEXT INDEX on dbo.Products)
SELECT TOP (10) Id, Name, Price, FT.[RANK] AS Relevance
FROM dbo.Products AS P
INNER JOIN CONTAINSTABLE(dbo.Products, Name, 'FORMSOF(INFLECTIONAL, "parcel")') AS FT
    ON P.Id = FT.[KEY]
ORDER BY FT.[RANK] DESC;
