const Appointment = require("../models/Appointment");
const QueueToken = require("../models/QueueToken");
const predictor = require("../services/predictionService");

exports.bookAppointment = async (req, res) => {
  const { doctorName, appointmentDate } = req.body;

  const appointment = await Appointment.create({
    doctorName,
    appointmentDate,
  });

  res.json(appointment);
};

exports.checkInPatient = async (req, res) => {
  const appointmentId = req.params.id;
  const io = req.app.get("io");

  const lastToken = await QueueToken.findOne({
    order: [["tokenNumber", "DESC"]],
  });

  const nextToken = lastToken ? lastToken.tokenNumber + 1 : 1;

  const token = await QueueToken.create({
    tokenNumber: nextToken,
    startTime: new Date(),
  });

  await Appointment.update(
    { status: "checked_in" },
    { where: { id: appointmentId } },
  );

  io.emit("queueUpdated", {
    message: "New patient checked in",
    tokenNumber: nextToken,
  });

  res.json(token);
};

exports.completeConsultation = async (req, res) => {
  const tokenId = req.params.id;
  const io = req.app.get("io");

  await QueueToken.update(
    {
      status: "done",
      endTime: new Date(),
    },
    { where: { id: tokenId } },
  );

  io.emit("queueUpdated", { message: "Consultation completed" });

  res.json({ message: "Consultation completed" });
};

exports.getPrediction = async (req, res) => {
  const estimate = await predictor.predictWaitTime();
  res.json({ estimatedMinutes: estimate });
};