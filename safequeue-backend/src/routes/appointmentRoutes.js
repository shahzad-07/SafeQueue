const express = require("express");
const router = express.Router();
const controller = require("../controllers/appointmentController");

router.post("/book", controller.bookAppointment);
router.post("/checkin/:id", controller.checkInPatient);
router.post("/complete/:id", controller.completeConsultation);
router.get("/predict", controller.getPrediction);

module.exports = router;
