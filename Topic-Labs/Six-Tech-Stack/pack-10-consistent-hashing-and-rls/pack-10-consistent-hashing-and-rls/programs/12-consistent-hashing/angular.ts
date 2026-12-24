import { Component, input } from "@angular/core";

@Component({
  selector: "app-shard-badge",
  template: `<span>Tenant <code>{{ tenantId() }}</code> &rarr; <strong>{{ shard() }}</strong></span>`,
})
export class ShardBadgeComponent {
  tenantId = input.required<string>();
  shard = input.required<string>();
}
