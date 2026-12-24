// Java 25 — Dijkstra Shortest Path using PriorityQueue
import java.util.*;

public final class RouteOptimizer {
    public record Edge(String to, int cost) {}
    private record State(String node, int dist) {}

    public static Map<String, Integer> dijkstra(Map<String, List<Edge>> graph, String start) {
        Map<String, Integer> dist = new HashMap<>();
        dist.put(start, 0);
        PriorityQueue<State> pq = new PriorityQueue<>(Comparator.comparingInt(State::dist));
        pq.add(new State(start, 0));

        while (!pq.isEmpty()) {
            State cur = pq.poll();
            if (cur.dist() > dist.getOrDefault(cur.node(), Integer.MAX_VALUE)) continue;
            for (Edge e : graph.getOrDefault(cur.node(), List.of())) {
                int nd = cur.dist() + e.cost();
                if (nd < dist.getOrDefault(e.to(), Integer.MAX_VALUE)) {
                    dist.put(e.to(), nd);
                    pq.add(new State(e.to(), nd));
                }
            }
        }
        return dist;
    }
}
