const { User, Employee, Department } = require('../models');

exports.getEmployees = async (req, res) => {
  try {
    const employees = await Employee.findAll({
      include: [
        { model: User, attributes: ['id', 'name', 'email', 'role', 'isActive'] },
        { model: Department, attributes: ['name'] }
      ]
    });
    res.json(employees);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getEmployeeById = async (req, res) => {
  try {
    const employee = await Employee.findOne({
      where: { id: req.params.id },
      include: [
        { model: User, attributes: ['id', 'name', 'email', 'role', 'isActive'] },
        { model: Department }
      ]
    });
    if (!employee) return res.status(404).json({ message: 'Employee not found' });
    res.json(employee);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateEmployee = async (req, res) => {
  try {
    const { designation, salary, departmentId, isActive } = req.body;
    const employee = await Employee.findByPk(req.params.id);
    if (!employee) return res.status(404).json({ message: 'Employee not found' });

    // Update Employee details
    employee.designation = designation || employee.designation;
    employee.salary = salary || employee.salary;
    employee.departmentId = departmentId || employee.departmentId;
    await employee.save();

    // Update User status if provided
    if (typeof isActive !== 'undefined') {
      const user = await User.findByPk(employee.userId);
      user.isActive = isActive;
      await user.save();
    }

    res.json({ message: 'Employee updated successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};