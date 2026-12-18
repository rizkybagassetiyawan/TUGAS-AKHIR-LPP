const { Sequelize } = require('sequelize');

const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: './data/warehouse.sqlite',
  logging: false
});

module.exports = sequelize;