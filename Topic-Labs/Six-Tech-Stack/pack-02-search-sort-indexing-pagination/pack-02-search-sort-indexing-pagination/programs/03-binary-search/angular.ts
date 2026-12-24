import { Component, computed, signal } from "@angular/core";
import { binarySearch } from "./nodejs";

@Component({
  selector: "app-binary-search",
  template: `
    <p>Sorted IDs: 101, 204, 309, 412, 550, 680, 799</p>
    <input type="number" [value]="target()" (input)="target.set(+$any($event.target).value || 0)" />
    <p>{{ message() }}</p>
  `,
})
export class BinarySearchComponent {
  sortedIds = [101, 204, 309, 412, 550, 680, 799];
  target = signal(412);
  message = computed(() => {
    const idx = binarySearch(this.sortedIds, this.target());
    return idx >= 0 ? `Found at index ${idx}` : "Not found (-1)";
  });
}
