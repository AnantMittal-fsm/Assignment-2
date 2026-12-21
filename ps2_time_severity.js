// Problem Statement 2: Total accidents by time of day and severity
db.uk_accidents.aggregate([
  {
    $group: {
      _id: {
        time: { $substr: ["$Start_Time", 10, 15] },
        Severity: "$Severity"
      },
      total: { $sum: 1 }
    }
  },
  {
    $sort: {
      "_id.Severity": 1,
      total: -1
    }
  }
]);
