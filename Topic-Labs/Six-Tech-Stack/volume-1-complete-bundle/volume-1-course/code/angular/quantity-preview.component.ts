import { Component, computed, input, signal } from "@angular/core";

@Component({
  selector: "app-quantity-preview",
  template: `
    <input type="number" min="1" [value]="qty()" (input)="qty.set(+$any($event.target).value || 1)" />
    <span>Preview total: \${{ previewTotal().toFixed(2) }}</span>
  `,
})
export class QuantityPreviewComponent {
  unitPrice = input.required<number>();
  qty = signal(1);
  previewTotal = computed(() => this.unitPrice() * Math.max(1, this.qty()));
}
