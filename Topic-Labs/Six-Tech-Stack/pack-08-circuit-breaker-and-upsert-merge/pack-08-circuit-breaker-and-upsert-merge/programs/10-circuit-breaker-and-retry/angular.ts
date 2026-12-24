import { Component, input } from "@angular/core";

@Component({
  selector: "app-fallback-banner",
  template: `
    @if (degraded()) {
      <p role="status">Service temporarily degraded. Showing cached state.</p>
    }
  `,
})
export class FallbackBannerComponent {
  degraded = input(false);
}
