// MongoDB 5.0+ using $setWindowFields
db.orders.aggregate([
  {
    $setWindowFields: {
      partitionBy: "$productId",
      sortBy: { createdAt: 1, _id: 1 },
      output: {
        runningRevenue: {
          $sum: { $multiply: ["$quantity", "$unitPrice"] },
          window: { documents: ["unbounded", "current"] }
        }
      }
    }
  }
]);
