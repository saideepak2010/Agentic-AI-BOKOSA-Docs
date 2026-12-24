// C# 14 / .NET 10 — Minimal Circuit Breaker (use Polly / Microsoft.Extensions.Resilience in prod)
public sealed class SimpleCircuitBreaker(int failureThreshold, TimeSpan openDuration)
{
    private int _failures;
    private DateTimeOffset _openUntil = DateTimeOffset.MinValue;
    private readonly object _lock = new();

    public T Execute<T>(Func<T> action)
    {
        lock (_lock)
        {
            if (DateTimeOffset.UtcNow < _openUntil)
                throw new InvalidOperationException("Circuit OPEN — failing fast");
        }
        try
        {
            var result = action();
            lock (_lock) { _failures = 0; _openUntil = DateTimeOffset.MinValue; }
            return result;
        }
        catch
        {
            lock (_lock)
            {
                if (++_failures >= failureThreshold)
                    _openUntil = DateTimeOffset.UtcNow.Add(openDuration);
            }
            throw;
        }
    }
}
