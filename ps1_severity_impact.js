// Problem Statement 1: Total accidents and average effect on road by accident severity
db.uk_accidents.aggregate([
  {
    $group: {
      _id: "$Severity",
      total_accidents: { $sum: 1 },
      Total_mile: { $sum: "$Distance(mi)" }
    }
  },
  {
    $addFields: {
      avg_mile: { $divide: ["$Total_mile", "$total_accidents"] }
    }
  },
  {
    $sort: { _id: 1 }
  }
]);
