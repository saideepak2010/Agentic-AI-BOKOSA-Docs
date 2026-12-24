import { Component, input } from "@angular/core";

@Component({
  selector: "app-cache-badge",
  template: `<span>{{ hit() ? 'CACHE HIT' : 'CACHE MISS' }} (TTL: {{ ttlSec() }}s)</span>`,
})
export class CacheBadgeComponent {
  hit = input(false);
  ttlSec = input(300);
}
