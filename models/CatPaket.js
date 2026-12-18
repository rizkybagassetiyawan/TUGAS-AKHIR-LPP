const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const ParcelLog = sequelize.define('ParcelLog', {
  parcelType: { type: DataTypes.STRING, allowNull: false },
  region: { type: DataTypes.STRING, allowNull: false },
  status: { type: DataTypes.ENUM('sorted', 'missed'), allowNull: false },
  pointsEarned: { type: DataTypes.INTEGER, defaultValue: 0 }
});

module.exports = ParcelLog;