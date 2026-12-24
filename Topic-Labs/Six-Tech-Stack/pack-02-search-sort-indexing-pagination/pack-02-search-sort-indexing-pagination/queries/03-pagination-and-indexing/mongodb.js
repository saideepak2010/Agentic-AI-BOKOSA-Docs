db.orders.createIndex({ createdAt: -1, _id: -1 });

db.orders.find({
  $or: [
    { createdAt: { $lt: cursorTs } },
    { createdAt: cursorTs, _id: { $lt: cursorId } }
  ]
})
.sort({ createdAt: -1, _id: -1 })
.limit(20);
