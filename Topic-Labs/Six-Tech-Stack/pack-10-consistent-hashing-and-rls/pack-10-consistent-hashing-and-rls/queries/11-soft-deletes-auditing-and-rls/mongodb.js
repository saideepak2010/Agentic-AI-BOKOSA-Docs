// MongoDB: Partial unique index for active records + immutable audit collection
db.orders.createIndex(
  { tenantId: 1, idempotencyKey: 1 },
  { unique: true, partialFilterExpression: { deletedAt: null } }
);

db.audit_log.insertOne({
  entity: "orders",
  action: "SOFT_DELETE",
  tenantId: 1,
  actorId: "ops-user-42",
  at: new Date()
});
