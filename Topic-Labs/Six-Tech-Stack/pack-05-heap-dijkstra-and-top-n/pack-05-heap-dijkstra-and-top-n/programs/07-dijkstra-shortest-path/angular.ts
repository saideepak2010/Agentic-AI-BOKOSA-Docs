import { Component } from "@angular/core";
import { dijkstra, Edge } from "./nodejs";

@Component({
  selector: "app-shortest-route",
  template: `
    <ul>
      @for (entry of entries; track entry[0]) {
        <li>{{ entry[0] }}: {{ entry[1] }} min</li>
      }
    </ul>
  `,
})
export class ShortestRouteComponent {
  graph: Record<string, Edge[]> = {
    Chennai: [{ to: "Velachery", cost: 12 }, { to: "Tambaram", cost: 25 }],
    Velachery: [{ to: "Medavakkam", cost: 8 }],
    Tambaram: [{ to: "Medavakkam", cost: 10 }],
  };
  entries = Object.entries(dijkstra(this.graph, "Chennai"));
}
