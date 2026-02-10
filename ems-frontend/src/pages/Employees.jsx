import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getEmployees } from '../features/employee/employeeSlice';
import api from '../services/api';
import { useNavigate } from 'react-router-dom'; // <--- IMPORT IS CRITICAL

const Employees = () => {
  const dispatch = useDispatch();
  const { employees, isLoading } = useSelector((state) => state.employees);
  const [search, setSearch] = useState('');
  const navigate = useNavigate(); // <--- HOOK IS CRITICAL

  useEffect(() => {
    dispatch(getEmployees());
  }, [dispatch]);

  const toggleStatus = async (id, currentStatus) => {
    if (window.confirm(`Are you sure you want to ${currentStatus ? 'deactivate' : 'activate'} this user?`)) {
      try {
        await api.put(`/employees/${id}`, { isActive: !currentStatus });
        dispatch(getEmployees());
      } catch (error) {
        alert('Action failed');
      }
    }
  };

  // Safely handle filtering even if data is missing
  const filtered = employees.filter(emp => 
    emp?.User?.name?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Employees</h2>
        <input 
          type="text" 
          placeholder="Search by name..." 
          className="p-2 border rounded w-64"
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {isLoading ? <p>Loading...</p> : (
        <div className="bg-white shadow rounded overflow-hidden">
          <table className="w-full text-left">
            <thead className="bg-gray-200">
              <tr>
                <th className="p-4">Name</th>
                <th className="p-4">Email</th>
                <th className="p-4">Department</th>
                <th className="p-4">Designation</th>
                <th className="p-4">Status</th>
                <th className="p-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((emp) => (
                <tr key={emp.id} className="border-b hover:bg-gray-50">
                  <td className="p-4 font-medium">{emp.User?.name}</td>
                  <td className="p-4 text-gray-600">{emp.User?.email}</td>
                  <td className="p-4">{emp.Department?.name || 'N/A'}</td>
                  <td className="p-4">{emp.designation}</td>
                  <td className="p-4">
                    <span className={`px-2 py-1 rounded text-xs font-semibold ${emp.User?.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                      {emp.User?.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td className="p-4">
                    <button 
                      onClick={() => navigate(`/employees/edit/${emp.id}`)} 
                      className="text-blue-600 hover:text-blue-800 font-medium mr-4"
                    >
                      Edit
                    </button>
                    <button 
                      onClick={() => toggleStatus(emp.id, emp.User.isActive)}
                      className={`${emp.User.isActive ? 'text-red-600 hover:text-red-800' : 'text-green-600 hover:text-green-800'} font-medium`}
                    >
                      {emp.User.isActive ? 'Deactivate' : 'Activate'}
                    </button>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan="6" className="p-4 text-center text-gray-500">No employees found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Employees;