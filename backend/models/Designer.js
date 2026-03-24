const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Designer = sequelize.define('Designer', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  location: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  specialization: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  rating: {
    type: DataTypes.FLOAT,
    defaultValue: 0,
  },
}, {
  // Adding indexes to location and specialization as requested
  indexes: [
    {
      unique: false,
      fields: ['location']
    },
    {
      unique: false,
      fields: ['specialization']
    }
  ]
});

module.exports = Designer;
