import { useState } from "react";
import { bfs, dfs, HubGraph } from "./nodejs";

const HUBS: HubGraph = {
  Chennai: ["Tambaram", "Velachery"],
  Tambaram: ["Medavakkam"],
  Velachery: ["Adyar"],
};

export function RouteExplorer() {
  const [mode, setMode] = useState<"BFS" | "DFS">("BFS");
  const result = mode === "BFS" ? bfs(HUBS, "Chennai") : dfs(HUBS, "Chennai");
  return (
    <div>
      <button onClick={() => setMode("BFS")}>BFS (Shortest Hops)</button>
      <button onClick={() => setMode("DFS")}>DFS (Depth First)</button>
      <p>{mode}: {result.join(" -> ")}</p>
    </div>
  );
}
