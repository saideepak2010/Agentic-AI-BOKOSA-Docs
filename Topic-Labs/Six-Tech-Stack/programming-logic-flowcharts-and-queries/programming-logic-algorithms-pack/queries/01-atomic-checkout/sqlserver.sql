BEGIN TRY
    BEGIN TRANSACTION;
    IF EXISTS (SELECT 1 FROM dbo.Orders WITH (UPDLOCK, HOLDLOCK) WHERE IdempotencyKey = @Key)
    BEGIN
        SELECT Id, ProductId, Quantity, UnitPrice FROM dbo.Orders WHERE IdempotencyKey = @Key;
        COMMIT TRANSACTION;
        RETURN;
    END;
    DECLARE @Updated TABLE (Price DECIMAL(12,2));
    UPDATE dbo.Products SET Stock = Stock - @Qty
    OUTPUT inserted.Price INTO @Updated
    WHERE Id = @ProductId AND Stock >= @Qty;
    IF NOT EXISTS (SELECT 1 FROM @Updated) THROW 50002, 'Insufficient stock', 1;
    INSERT dbo.Orders (ProductId, Quantity, UnitPrice, IdempotencyKey)
    SELECT @ProductId, @Qty, Price, @Key FROM @Updated;
    COMMIT TRANSACTION;
END TRY
BEGIN CATCH
    IF @@TRANCOUNT > 0 ROLLBACK TRANSACTION;
    THROW;
END CATCH;
