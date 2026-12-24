// Atomic conditional decrement on replica set / sharded cluster
const updated = db.products.findOneAndUpdate(
  { _id: 1, stock: { $gte: 2 } },
  { $inc: { stock: -2 } },
  { returnDocument: "after" }
);
if (!updated) throw new Error("409 Insufficient stock");
db.orders.insertOne({ productId: 1, quantity: 2, unitPrice: updated.price, idempotencyKey: "key-001" });
