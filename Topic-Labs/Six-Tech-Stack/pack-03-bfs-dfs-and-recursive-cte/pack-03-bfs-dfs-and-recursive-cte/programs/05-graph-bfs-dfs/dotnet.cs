// C# 14 / .NET 10 — BFS (Queue) & DFS (Stack) on Delivery Hub Graph
// Time: O(V + E) | Space: O(V)
public static class HubRouter
{
    public static List<string> Bfs(Dictionary<string, string[]> graph, string start)
    {
        var visited = new HashSet<string> { start };
        var queue = new Queue<string>([start]);
        var order = new List<string>();
        while (queue.Count > 0)
        {
            var node = queue.Dequeue();
            order.Add(node);
            foreach (var next in graph.GetValueOrDefault(node, []))
                if (visited.Add(next)) queue.Enqueue(next);
        }
        return order;
    }

    public static List<string> Dfs(Dictionary<string, string[]> graph, string start)
    {
        var visited = new HashSet<string>();
        var stack = new Stack<string>([start]);
        var order = new List<string>();
        while (stack.Count > 0)
        {
            var node = stack.Pop();
            if (!visited.Add(node)) continue;
            order.Add(node);
            foreach (var next in graph.GetValueOrDefault(node, []).Reverse())
                if (!visited.Contains(next)) stack.Push(next);
        }
        return order;
    }
}
