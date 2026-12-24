// Java 25 — BFS (Queue) & DFS (Deque Stack)
// Time: O(V + E) | Space: O(V)
import java.util.*;

public final class HubRouter {
    public static List<String> bfs(Map<String, List<String>> graph, String start) {
        Set<String> visited = new HashSet<>(Set.of(start));
        Queue<String> queue = new ArrayDeque<>(List.of(start));
        List<String> order = new ArrayList<>();
        while (!queue.isEmpty()) {
            String node = queue.poll();
            order.add(node);
            for (String next : graph.getOrDefault(node, List.of())) {
                if (visited.add(next)) queue.add(next);
            }
        }
        return order;
    }

    public static List<String> dfs(Map<String, List<String>> graph, String start) {
        Set<String> visited = new HashSet<>();
        Deque<String> stack = new ArrayDeque<>(List.of(start));
        List<String> order = new ArrayList<>();
        while (!stack.isEmpty()) {
            String node = stack.pop();
            if (!visited.add(node)) continue;
            order.add(node);
            List<String> neighbors = graph.getOrDefault(node, List.of());
            for (int i = neighbors.size() - 1; i >= 0; i--) {
                String next = neighbors.get(i);
                if (!visited.contains(next)) stack.push(next);
            }
        }
        return order;
    }
}
