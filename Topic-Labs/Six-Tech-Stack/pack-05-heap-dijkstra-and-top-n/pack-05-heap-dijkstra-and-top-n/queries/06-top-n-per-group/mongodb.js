// MongoDB 5.2+ using $topN accumulator
db.orders.aggregate([
  { $addFields: { revenue: { $multiply: ["$quantity", "$unitPrice"] } } },
  {
    $group: {
      _id: "$productId",
      top3: {
        $topN: {
          n: 3,
          sortBy: { revenue: -1, _id: -1 },
          output: { orderId: "$_id", revenue: "$revenue" }
        }
      }
    }
  }
]);
