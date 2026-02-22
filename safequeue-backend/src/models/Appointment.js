const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Appointment = sequelize.define("Appointment", {
  doctorName: {
    type: DataTypes.STRING,
    allowNull: false,
  },

  appointmentDate: {
    type: DataTypes.DATE,
    allowNull: false,
  },

  status: {
    type: DataTypes.ENUM("booked", "checked_in", "completed"),
    defaultValue: "booked",
  },
});

module.exports = Appointment;
