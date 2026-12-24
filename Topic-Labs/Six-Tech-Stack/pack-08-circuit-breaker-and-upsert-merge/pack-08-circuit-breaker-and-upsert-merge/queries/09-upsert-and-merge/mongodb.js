db.products.updateOne(
  { _id: 1 },
  { $set: { name: "Parcel Box", price: 129.0, stock: 10 } },
  { upsert: true }
);
