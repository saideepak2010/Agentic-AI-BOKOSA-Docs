import { Component, OnDestroy, input, signal } from "@angular/core";

@Component({
  selector: "app-order-stream",
  template: `<p>Order #{{ orderId() }} status: <strong>{{ status() }}</strong></p>`,
})
export class OrderStreamComponent implements OnDestroy {
  orderId = input.required<number>();
  status = signal("CONNECTING");
  private es?: EventSource;

  ngOnInit() {
    this.es = new EventSource(`/api/orders/${this.orderId()}/events`);
    this.es.onmessage = (e) => this.status.set(JSON.parse(e.data).status);
  }
  ngOnDestroy() {
    this.es?.close();
  }
}
