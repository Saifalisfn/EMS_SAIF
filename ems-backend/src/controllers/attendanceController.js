const { Attendance, Employee } = require('../models');
const { Op } = require('sequelize');

exports.punchIn = async (req, res) => {
  try {
    const userId = req.user.id;
    const employee = await Employee.findOne({ where: { userId } });
    if (!employee) return res.status(404).json({ message: 'Employee record not found' });

    const today = new Date().toISOString().split('T')[0];
    
    // Check if already punched in
    const existing = await Attendance.findOne({
      where: { employeeId: employee.id, date: today }
    });

    if (existing) return res.status(400).json({ message: 'Already punched in for today' });

    await Attendance.create({
      employeeId: employee.id,
      date: today,
      punchIn: new Date(),
      status: 'PRESENT'
    });

    res.json({ message: 'Punched in successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.punchOut = async (req, res) => {
  try {
    const userId = req.user.id;
    const employee = await Employee.findOne({ where: { userId } });
    
    const today = new Date().toISOString().split('T')[0];
    const attendance = await Attendance.findOne({
      where: { employeeId: employee.id, date: today }
    });

    if (!attendance) return res.status(400).json({ message: 'No punch-in record found for today' });
    if (attendance.punchOut) return res.status(400).json({ message: 'Already punched out' });

    attendance.punchOut = new Date();
    await attendance.save();

    res.json({ message: 'Punched out successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getHistory = async (req, res) => {
  try {
    let whereClause = {};
    
    // If not Admin/HR, restricted to own data
    if (req.user.role === 'EMPLOYEE' || req.user.role === 'MANAGER') {
      const employee = await Employee.findOne({ where: { userId: req.user.id } });
      whereClause.employeeId = employee.id;
    }

    const attendance = await Attendance.findAll({
      where: whereClause,
      include: [{ model: Employee, attributes: ['userId'] }], // Expand as needed
      order: [['date', 'DESC']]
    });

    res.json(attendance);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};