const sequelize = require('../config/database');
const Simulation = require('./Simulatsi');
const ParcelLog = require('./CatPaket');

// Relasi One-to-Many
Simulation.hasMany(ParcelLog, { onDelete: 'CASCADE', foreignKey: 'simulationId' });
ParcelLog.belongsTo(Simulation, { foreignKey: 'simulationId' });

module.exports = { sequelize, Simulation, ParcelLog };
