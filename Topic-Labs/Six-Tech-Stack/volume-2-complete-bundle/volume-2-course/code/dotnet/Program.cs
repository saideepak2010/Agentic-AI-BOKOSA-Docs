var builder = WebApplication.CreateBuilder(args);
builder.Services.AddProblemDetails();
var app = builder.Build();
app.UseExceptionHandler();

var products = new Dictionary<long, ProductDto>
{
    [1] = new(1, "Parcel Box", 125.00m, 5)
};

app.MapGet("/api/products", () => Results.Ok(products.Values));
app.MapGet("/api/products/{id:long}", (long id) =>
    products.TryGetValue(id, out var p) ? Results.Ok(p) : Results.NotFound());

app.MapPost("/api/orders", (CreateOrderRequest req, HttpContext ctx) =>
{
    if (req.Quantity <= 0) return Results.BadRequest(new { error = "quantity must be > 0" });
    if (!products.TryGetValue(req.ProductId, out var p)) return Results.NotFound();
    if (p.Stock < req.Quantity) return Results.Conflict(new { error = "insufficient inventory" });
    var key = ctx.Request.Headers["Idempotency-Key"].FirstOrDefault() ?? "missing-key";
    return Results.Created("/api/orders/101", new OrderResponse(101, p.Id, req.Quantity, p.Price, "RESERVED", key));
});

app.Run();

record ProductDto(long Id, string Name, decimal Price, int Stock);
record CreateOrderRequest(long ProductId, int Quantity);
record OrderResponse(long OrderId, long ProductId, int Quantity, decimal UnitPrice, string Status, string IdempotencyKey);
