import { Component, computed, signal } from "@angular/core";
import { maxWindowSumCents } from "./nodejs";

@Component({
  selector: "app-revenue-window",
  template: `
    <input type="number" min="1" max="6" [value]="k()" (input)="k.set(+$any($event.target).value || 1)" />
    <p>Best {{ k() }}-day revenue: \${{ bestFormatted() }}</p>
  `,
})
export class RevenueWindowComponent {
  dailyCents = [12000, 15000, 9000, 21000, 18000, 14000];
  k = signal(3);
  bestFormatted = computed(() => {
    const clamped = Math.min(Math.max(1, this.k()), this.dailyCents.length);
    return (maxWindowSumCents(this.dailyCents, clamped) / 100).toFixed(2);
  });
}
