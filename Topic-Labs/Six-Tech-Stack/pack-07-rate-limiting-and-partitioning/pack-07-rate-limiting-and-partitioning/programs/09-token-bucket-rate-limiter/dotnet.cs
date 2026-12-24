// C# 14 / .NET 10 — Thread-Safe Token Bucket Rate Limiter
public sealed class TokenBucketLimiter(double capacity, double refillPerSecond)
{
    private readonly object _lock = new();
    private double _tokens = capacity;
    private long _lastTicks = Environment.TickCount64;

    public bool TryConsume(double cost = 1.0)
    {
        lock (_lock)
        {
            long now = Environment.TickCount64;
            double elapsedSec = Math.Max(0, (now - _lastTicks) / 1000.0);
            _lastTicks = now;
            _tokens = Math.Min(capacity, _tokens + elapsedSec * refillPerSecond);
            if (_tokens < cost) return false;
            _tokens -= cost;
            return true;
        }
    }
}
