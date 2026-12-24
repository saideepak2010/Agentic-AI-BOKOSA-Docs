// Node.js / TypeScript — Dijkstra Shortest Path (educational min-selection queue)
export type Edge = { to: string; cost: number };

export function dijkstra(graph: Record<string, Edge[]>, start: string): Record<string, number> {
  const dist: Record<string, number> = { [start]: 0 };
  const pq: Array<{ node: string; d: number }> = [{ node: start, d: 0 }];

  while (pq.length > 0) {
    pq.sort((a, b) => a.d - b.d); // Use a binary heap library in high-scale prod
    const { node: u, d } = pq.shift()!;
    if (d > (dist[u] ?? Infinity)) continue;
    for (const { to: v, cost: w } of graph[u] ?? []) {
      const nd = d + w;
      if (nd < (dist[v] ?? Infinity)) {
        dist[v] = nd;
        pq.push({ node: v, d: nd });
      }
    }
  }
  return dist;
}
