const { User, Employee, Department, Attendance } = require('../models');
const { Op } = require('sequelize');

exports.getStats = async (req, res) => {
  try {
    const totalEmployees = await Employee.count();
    const totalDepartments = await Department.count();
    
    const today = new Date().toISOString().split('T')[0];
    const presentToday = await Attendance.count({
      where: { date: today, status: 'PRESENT' }
    });

    res.json({
      totalEmployees,
      totalDepartments,
      presentToday
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};