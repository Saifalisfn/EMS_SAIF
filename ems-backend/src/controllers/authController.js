const { User, Employee } = require('../models');
const { generateToken } = require('../config/jwt');
const { sequelize } = require('../config/db');

// Register - First User Logic
exports.register = async (req, res) => {
  const { name, email, password } = req.body;
  try {
    const userCount = await User.count();
    
    // Only allow public registration if no users exist
    if (userCount > 0) {
      return res.status(403).json({ message: 'Registration closed. Please contact Admin.' });
    }

    const user = await User.create({
      name,
      email,
      password,
      role: 'SUPER_ADMIN',
      firstLogin: false // Admin doesn't need force reset
    });

    res.status(201).json({
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      token: generateToken(user.id, user.role),
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Onboard Employee (HR/Admin only)
exports.onboardEmployee = async (req, res) => {
  const { name, email, password, role, departmentId, designation, salary, joinDate } = req.body;
  
  const t = await sequelize.transaction();

  try {
    const userExists = await User.findOne({ where: { email } });
    if (userExists) {
      await t.rollback();
      return res.status(400).json({ message: 'User already exists' });
    }

    // Create User
    const user = await User.create({
      name,
      email,
      password, // Should be a temp password provided by HR
      role: role || 'EMPLOYEE',
      firstLogin: true
    }, { transaction: t });

    // Create Employee Profile
    await Employee.create({
      userId: user.id,
      departmentId,
      designation,
      salary,
      joinDate
    }, { transaction: t });

    await t.commit();
    res.status(201).json({ message: 'Employee onboarded successfully' });

  } catch (error) {
    await t.rollback();
    res.status(500).json({ message: error.message });
  }
};

exports.login = async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ where: { email } });

    if (user && (await user.matchPassword(password))) {
      if (!user.isActive) {
        return res.status(401).json({ message: 'Account is inactive' });
      }

      res.json({
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        firstLogin: user.firstLogin,
        token: generateToken(user.id, user.role),
      });
    } else {
      res.status(401).json({ message: 'Invalid email or password' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.resetPassword = async (req, res) => {
  const { oldPassword, newPassword } = req.body;
  try {
    const user = await User.findByPk(req.user.id);
    
    // If first login, old password isn't strictly required to be checked again if authenticated, 
    // but for security usually we check. However, if firstLogin is true, we force update.
    
    if (!user.firstLogin) {
      if (!(await user.matchPassword(oldPassword))) {
        return res.status(400).json({ message: 'Invalid old password' });
      }
    }

    user.password = newPassword;
    user.firstLogin = false;
    await user.save();

    res.json({ message: 'Password updated successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};