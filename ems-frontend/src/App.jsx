import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Employees from './pages/Employees';
import Departments from './pages/Departments';
import OnboardEmployee from './pages/OnboardEmployee';
import Attendance from './pages/Attendance';
import ResetPassword from './pages/ResetPassword';
import EditEmployee from './pages/EditEmployee'; // <--- IMPORT IS CRITICAL

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        
        <Route element={<ProtectedRoute />}>
          <Route element={<Layout />}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/attendance" element={<Attendance />} />
            
            <Route element={<ProtectedRoute roles={['SUPER_ADMIN', 'HR']} />}>
              <Route path="/employees" element={<Employees />} />
              <Route path="/employees/edit/:id" element={<EditEmployee />} /> {/* <--- ROUTE IS CRITICAL */}
              <Route path="/departments" element={<Departments />} />
              <Route path="/onboard" element={<OnboardEmployee />} />
            </Route>
          </Route>
        </Route>
      </Routes>
    </Router>
  );
}

export default App;