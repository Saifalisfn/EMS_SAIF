import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Users, Building, CalendarCheck, UserPlus } from 'lucide-react';
import { useSelector } from 'react-redux';

const Sidebar = () => {
  const { user } = useSelector((state) => state.auth);
  const isAdminOrHR = user?.role === 'SUPER_ADMIN' || user?.role === 'HR';

  const activeClass = "flex items-center space-x-2 p-3 bg-blue-600 rounded-md";
  const inactiveClass = "flex items-center space-x-2 p-3 hover:bg-gray-700 rounded-md";

  return (
    <div className="w-64 bg-gray-900 text-white min-h-screen p-4">
      <h1 className="text-2xl font-bold mb-8">EMS Panel</h1>
      <nav className="space-y-2">
        <NavLink to="/" className={({ isActive }) => isActive ? activeClass : inactiveClass}>
          <LayoutDashboard size={20} />
          <span>Dashboard</span>
        </NavLink>
        
        <NavLink to="/attendance" className={({ isActive }) => isActive ? activeClass : inactiveClass}>
          <CalendarCheck size={20} />
          <span>Attendance</span>
        </NavLink>

        {isAdminOrHR && (
          <>
            <NavLink to="/employees" className={({ isActive }) => isActive ? activeClass : inactiveClass}>
              <Users size={20} />
              <span>Employees</span>
            </NavLink>
            <NavLink to="/departments" className={({ isActive }) => isActive ? activeClass : inactiveClass}>
              <Building size={20} />
              <span>Departments</span>
            </NavLink>
            <NavLink to="/onboard" className={({ isActive }) => isActive ? activeClass : inactiveClass}>
              <UserPlus size={20} />
              <span>Onboard</span>
            </NavLink>
          </>
        )}
      </nav>
    </div>
  );
};

export default Sidebar;