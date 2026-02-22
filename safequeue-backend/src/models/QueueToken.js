const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const QueueToken = sequelize.define("QueueToken", {
  tokenNumber: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },

  status: {
    type: DataTypes.ENUM("waiting", "serving", "done"),
    defaultValue: "waiting",
  },

  startTime: {
    type: DataTypes.DATE,
  },

  endTime: {
    type: DataTypes.DATE,
  },
});

module.exports = QueueToken;
