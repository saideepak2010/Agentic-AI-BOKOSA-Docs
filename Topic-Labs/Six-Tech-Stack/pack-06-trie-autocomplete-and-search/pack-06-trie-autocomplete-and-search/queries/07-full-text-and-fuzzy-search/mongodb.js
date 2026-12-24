// MongoDB: Text index query (for typo tolerance / fuzzy search, prefer Atlas Search $search)
db.products.createIndex({ name: "text" });

db.products.find(
  { $text: { $search: "parcel box" } },
  { score: { $meta: "textScore" }, name: 1, price: 1 }
)
.sort({ score: { $meta: "textScore" } })
.limit(10);
