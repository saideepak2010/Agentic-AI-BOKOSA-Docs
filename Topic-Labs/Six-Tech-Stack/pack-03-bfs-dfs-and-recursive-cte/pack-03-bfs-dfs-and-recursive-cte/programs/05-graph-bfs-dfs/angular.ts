import { Component, computed, signal } from "@angular/core";
import { bfs, dfs, HubGraph } from "./nodejs";

@Component({
  selector: "app-route-explorer",
  template: `
    <button (click)="mode.set('BFS')">BFS</button>
    <button (click)="mode.set('DFS')">DFS</button>
    <p>{{ mode() }}: {{ path() }}</p>
  `,
})
export class RouteExplorerComponent {
  hubs: HubGraph = {
    Chennai: ["Tambaram", "Velachery"],
    Tambaram: ["Medavakkam"],
    Velachery: ["Adyar"],
  };
  mode = signal<"BFS" | "DFS">("BFS");
  path = computed(() =>
    (this.mode() === "BFS" ? bfs(this.hubs, "Chennai") : dfs(this.hubs, "Chennai")).join(" -> ")
  );
}
