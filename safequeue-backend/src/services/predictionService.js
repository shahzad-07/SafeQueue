const QueueToken = require("../models/QueueToken");

exports.predictWaitTime = async (currentToken) => {
  const completed = await QueueToken.findAll({
    where: { status: "done" },
  });

  if (completed.length === 0) return 0;

  let total = 0;

  completed.forEach((t) => {
    total += new Date(t.endTime) - new Date(t.startTime);
  });

  const avgTime = total / completed.length;

  const waiting = await QueueToken.count({
    where: { status: "waiting" },
  });

  return Math.round((waiting * avgTime) / 60000); // minutes
};
