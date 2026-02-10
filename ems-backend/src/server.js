const express = require('express');
const cors = require('cors');
const path = require('path'); // <--- Import path
require('dotenv').config();
const { connectDB, sequelize } = require('./config/db');

const authRoutes = require('./routes/authRoutes');
const employeeRoutes = require('./routes/employeeRoutes');
const departmentRoutes = require('./routes/departmentRoutes');
const attendanceRoutes = require('./routes/attendanceRoutes');
const dashboardRoutes = require('./routes/dashboardRoutes');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Database Connection
connectDB();

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/employees', employeeRoutes);
app.use('/api/departments', departmentRoutes);
app.use('/api/attendance', attendanceRoutes);
app.use('/api/dashboard', dashboardRoutes);

// --- DEPLOYMENT CONFIGURATION ---
// 1. Serve static files from the React frontend
// Adjust the path to point to your frontend build folder
const buildPath = path.join(__dirname, '../../ems-frontend/build');
app.use(express.static(buildPath));

// 2. Catch-all route: If request doesn't match API, send React index.html
app.get('*', (req, res) => {
  res.sendFile(path.join(buildPath, 'index.html'));
});
// --------------------------------

// Sync Models
sequelize.sync({ alter: true }).then(() => {
  console.log('Database Synced');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});