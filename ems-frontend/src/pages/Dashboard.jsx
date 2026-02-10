import React, { useEffect, useState } from 'react';
import api from '../services/api';

const Dashboard = () => {
  const [stats, setStats] = useState({ totalEmployees: 0, totalDepartments: 0, presentToday: 0 });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const { data } = await api.get('/dashboard/stats');
        setStats(data);
      } catch (error) {
        console.error(error);
      }
    };
    fetchStats();
  }, []);

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Dashboard</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded shadow-md border-l-4 border-blue-500">
          <h3 className="text-gray-500">Total Employees</h3>
          <p className="text-3xl font-bold">{stats.totalEmployees}</p>
        </div>
        <div className="bg-white p-6 rounded shadow-md border-l-4 border-green-500">
          <h3 className="text-gray-500">Total Departments</h3>
          <p className="text-3xl font-bold">{stats.totalDepartments}</p>
        </div>
        <div className="bg-white p-6 rounded shadow-md border-l-4 border-purple-500">
          <h3 className="text-gray-500">Present Today</h3>
          <p className="text-3xl font-bold">{stats.presentToday}</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;