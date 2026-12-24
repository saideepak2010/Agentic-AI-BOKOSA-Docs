import { dijkstra, Edge } from "./nodejs";

const GRAPH: Record<string, Edge[]> = {
  Chennai: [{ to: "Velachery", cost: 12 }, { to: "Tambaram", cost: 25 }],
  Velachery: [{ to: "Medavakkam", cost: 8 }],
  Tambaram: [{ to: "Medavakkam", cost: 10 }],
};

export function ShortestRouteCard() {
  const dist = dijkstra(GRAPH, "Chennai");
  return (
    <ul>
      {Object.entries(dist).map(([hub, mins]) => (
        <li key={hub}>{hub}: {mins} min</li>
      ))}
    </ul>
  );
}
