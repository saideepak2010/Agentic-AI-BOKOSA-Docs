// C# 14 / .NET 10 — Dijkstra Shortest Path using PriorityQueue<TElement, TPriority>
public static class RouteOptimizer
{
    public static Dictionary<string, int> Dijkstra(
        Dictionary<string, (string To, int Cost)[]> graph, string start)
    {
        var dist = new Dictionary<string, int> { [start] = 0 };
        var pq = new PriorityQueue<string, int>();
        pq.Enqueue(start, 0);

        while (pq.TryDequeue(out var u, out var d))
        {
            if (d > dist.GetValueOrDefault(u, int.MaxValue)) continue;
            foreach (var (v, w) in graph.GetValueOrDefault(u, []))
            {
                int nd = d + w;
                if (nd < dist.GetValueOrDefault(v, int.MaxValue))
                {
                    dist[v] = nd;
                    pq.Enqueue(v, nd);
                }
            }
        }
        return dist;
    }
}
