// Angular (Signals + TypeScript) — Interactive Two-Sum Widget
import { Component, computed, signal } from "@angular/core";
import { twoSum } from "./nodejs";

@Component({
  selector: "app-two-sum",
  template: `
    <p>Parcel Weights: 2, 7, 11, 15, 3</p>
    <input type="number" [value]="target()" (input)="target.set(+$any($event.target).value || 0)" />
    <p>{{ resultText() }}</p>
  `,
})
export class TwoSumComponent {
  weights = [2, 7, 11, 15, 3];
  target = signal(10);
  resultText = computed(() => {
    const pair = twoSum(this.weights, this.target());
    return pair ? `Match indices: [${pair[0]}, ${pair[1]}]` : "No matching pair";
  });
}
