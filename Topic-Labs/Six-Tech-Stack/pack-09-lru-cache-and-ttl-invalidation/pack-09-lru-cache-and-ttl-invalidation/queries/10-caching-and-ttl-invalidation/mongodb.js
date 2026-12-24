// MongoDB: TTL index automatically expires temporary cache/session/idempotency docs
db.api_cache.createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 });

db.api_cache.insertOne({
  _id: "product:1",
  payload: { id: 1, name: "Parcel Box", price: 125.0 },
  expiresAt: new Date(Date.now() + 300_000)
});
