// Node.js / TypeScript — Idempotent Checkout Logic
export interface OrderRecord { orderId: number; unitPriceCents: number; quantity: number; }

export class CheckoutService {
  private products = new Map<number, { priceCents: number; stock: number }>([[1, { priceCents: 12500, stock: 5 }]]);
  private orders = new Map<string, OrderRecord>();

  placeOrder(productId: number, quantity: number, idempotencyKey: string): { status: number; body: unknown } {
    if (!Number.isInteger(quantity) || quantity <= 0 || !idempotencyKey.trim()) {
      return { status: 400, body: { error: "Invalid input" } };
    }
    const existing = this.orders.get(idempotencyKey);
    if (existing) return { status: 200, body: { ...existing, replayed: true } };
    const product = this.products.get(productId);
    if (!product) return { status: 404, body: { error: "Product not found" } };
    if (product.stock < quantity) return { status: 409, body: { error: "Insufficient stock" } };
    product.stock -= quantity;
    const record: OrderRecord = { orderId: this.orders.size + 1, unitPriceCents: product.priceCents, quantity };
    this.orders.set(idempotencyKey, record);
    return { status: 201, body: { ...record, replayed: false } };
  }
}
