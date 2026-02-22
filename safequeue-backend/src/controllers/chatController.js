const QueueToken = require("../models/QueueToken");
const predictor = require("../services/predictionService");

exports.chat = async (req, res) => {
  const { message } = req.body;

  const lower = message.toLowerCase();

  if (lower.includes("waiting time")) {
    const estimate = await predictor.predictWaitTime();
    return res.json({
      reply: `Estimated waiting time is approximately ${estimate} minutes.`,
    });
  }

  if (lower.includes("how many patients")) {
    const count = await QueueToken.count({
      where: { status: "waiting" },
    });

    return res.json({
      reply: `There are currently ${count} patients waiting.`,
    });
  }

  if (lower.includes("queue status")) {
    const serving = await QueueToken.findOne({
      where: { status: "serving" },
    });

    if (!serving) {
      return res.json({
        reply: "No patient is currently being served.",
      });
    }

    return res.json({
      reply: `Currently serving token number ${serving.tokenNumber}.`,
    });
  }

  return res.json({
    reply: "I'm here to help. You can ask about waiting time or queue status.",
  });
};
