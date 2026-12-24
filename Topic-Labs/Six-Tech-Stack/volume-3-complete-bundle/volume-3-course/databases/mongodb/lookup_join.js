// MongoDB: Equivalent of SQL JOIN using $lookup aggregation pipeline
db.orders.aggregate([
  { $match: { _id: 1 } },
  {
    $lookup: {
      from: "products",
      localField: "productId",
      foreignField: "_id",
      as: "product"
    }
  },
  { $unwind: "$product" },
  {
    $project: {
      orderId: "$_id",
      productName: "$product.name",
      quantity: 1,
      unitPrice: 1,
      lineTotal: { $multiply: ["$quantity", "$unitPrice"] }
    }
  }
]);
