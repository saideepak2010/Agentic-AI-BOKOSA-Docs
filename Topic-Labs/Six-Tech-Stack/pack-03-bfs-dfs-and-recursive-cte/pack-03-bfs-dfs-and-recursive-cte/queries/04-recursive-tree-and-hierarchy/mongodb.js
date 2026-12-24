// MongoDB recursive graph traversal using $graphLookup
db.hubs.aggregate([
  { $match: { parentId: null } },
  {
    $graphLookup: {
      from: "hubs",
      startWith: "$_id",
      connectFromField: "_id",
      connectToField: "parentId",
      as: "descendants",
      maxDepth: 10,
      depthField: "depth"
    }
  }
]);
