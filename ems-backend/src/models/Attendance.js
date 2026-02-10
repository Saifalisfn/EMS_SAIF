const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Attendance = sequelize.define('Attendance', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  employeeId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  date: {
    type: DataTypes.DATEONLY,
    allowNull: false,
  },
  punchIn: {
    type: DataTypes.DATE,
    allowNull: true,
  },
  punchOut: {
    type: DataTypes.DATE,
    allowNull: true,
  },
  status: {
    type: DataTypes.ENUM('PRESENT', 'ABSENT', 'LEAVE', 'HALF_DAY'),
    defaultValue: 'ABSENT',
  }
}, {
  timestamps: true,
});

module.exports = Attendance;