const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Simulation = sequelize.define('Simulation', {
  operatorName: { type: DataTypes.STRING, allowNull: false },
  mode: { type: DataTypes.ENUM('manual', 'ai', 'custom'), allowNull: false },
  loadLevel: { type: DataTypes.INTEGER, allowNull: false },
  sortedCount: { type: DataTypes.INTEGER, defaultValue: 0 },
  missedCount: { type: DataTypes.INTEGER, defaultValue: 0 },
  satisfactionPct: { type: DataTypes.FLOAT, defaultValue: 100 },
  rawScore: { type: DataTypes.INTEGER, defaultValue: 0 },
  efficiencyScore: { type: DataTypes.FLOAT, defaultValue: 0 }
  totalInvest: { type: DataTypes.INTEGER, defaultValue: 0 },
  maxCombo: { type: DataTypes.INTEGER, defaultValue: 0 }
});

module.exports = Simulation;
