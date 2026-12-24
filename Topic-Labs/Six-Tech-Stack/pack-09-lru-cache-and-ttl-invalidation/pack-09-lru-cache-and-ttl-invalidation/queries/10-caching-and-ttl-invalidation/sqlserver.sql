-- SQL Server: Indexed view / read model query hint (never cache authoritative checkout stock)
SELECT Id, Name, Price
FROM dbo.Products WITH (NOLOCK) -- Reporting only; NEVER use NOLOCK for checkout!
WHERE Id = 1;
