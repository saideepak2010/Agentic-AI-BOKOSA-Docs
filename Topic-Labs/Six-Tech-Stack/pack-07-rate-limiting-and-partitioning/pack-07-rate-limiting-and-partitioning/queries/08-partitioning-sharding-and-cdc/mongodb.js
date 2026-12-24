// MongoDB: Hashed sharding by tenantId + Change Streams for CDC
sh.shardCollection("parcelverse.orders", { tenantId: "hashed" });

const changeStream = db.getSiblingDB("parcelverse").orders.watch([
  { $match: { operationType: { $in: ["insert", "update"] } } }
]);
changeStream.on("change", (event) => {
  // Publish CDC event to broker / outbox relay
});
