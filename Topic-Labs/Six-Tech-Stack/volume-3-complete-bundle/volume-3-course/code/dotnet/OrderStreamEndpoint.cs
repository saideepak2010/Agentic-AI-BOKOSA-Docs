// ASP.NET Core 10 SSE-style live order status endpoint
app.MapGet("/api/orders/{id:long}/events", async (long id, HttpContext ctx, CancellationToken ct) =>
{
    ctx.Response.Headers.ContentType = "text/event-stream";
    var states = new[] { "RESERVED", "PACKED", "DISPATCHED" };
    foreach (var s in states)
    {
        await ctx.Response.WriteAsync($"data: {{"orderId":{id},"status":"{s}"}}\n\n", ct);
        await ctx.Response.Body.FlushAsync(ct);
        await Task.Delay(500, ct);
    }
});
