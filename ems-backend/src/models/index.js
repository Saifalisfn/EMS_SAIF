const { sequelize } = require('../config/db');
const User = require('./User');
const Employee = require('./Employee');
const Department = require('./Department');
const Attendance = require('./Attendance');

// User <-> Employee (One-to-One)
User.hasOne(Employee, { foreignKey: 'userId', onDelete: 'CASCADE' });
Employee.belongsTo(User, { foreignKey: 'userId' });

// Department <-> Employee (One-to-Many)
Department.hasMany(Employee, { foreignKey: 'departmentId' });
Employee.belongsTo(Department, { foreignKey: 'departmentId' });

// Employee <-> Attendance (One-to-Many)
Employee.hasMany(Attendance, { foreignKey: 'employeeId' });
Attendance.belongsTo(Employee, { foreignKey: 'employeeId' });

module.exports = {
  sequelize,
  User,
  Employee,
  Department,
  Attendance
};