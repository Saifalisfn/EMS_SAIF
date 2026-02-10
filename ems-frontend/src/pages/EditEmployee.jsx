import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';

const EditEmployee = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [departments, setDepartments] = useState([]);
  const [formData, setFormData] = useState({
    designation: '',
    salary: '',
    departmentId: '',
    isActive: true
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [empRes, deptRes] = await Promise.all([
          api.get(`/employees/${id}`),
          api.get('/departments')
        ]);
        
        const emp = empRes.data;
        setFormData({
          designation: emp.designation,
          salary: emp.salary,
          departmentId: emp.departmentId,
          isActive: emp.User ? emp.User.isActive : true
        });
        setDepartments(deptRes.data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching data:", error);
        alert('Error fetching employee data. Check console.');
        navigate('/employees');
      }
    };
    fetchData();
  }, [id, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.put(`/employees/${id}`, formData);
      alert('Employee Updated Successfully');
      navigate('/employees');
    } catch (error) {
      console.error("Update failed:", error);
      alert('Update failed. Check console for details.');
    }
  };

  if (loading) return <div className="p-10 text-center">Loading employee details...</div>;

  return (
    <div className="max-w-xl mx-auto bg-white p-8 rounded shadow mt-10">
      <h2 className="text-2xl font-bold mb-6">Edit Employee</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label className="block text-gray-700 font-bold mb-2">Designation</label>
          <input
            type="text"
            className="w-full p-2 border rounded"
            value={formData.designation}
            onChange={(e) => setFormData({ ...formData, designation: e.target.value })}
            required
          />
        </div>

        <div className="mb-4">
          <label className="block text-gray-700 font-bold mb-2">Salary</label>
          <input
            type="number"
            className="w-full p-2 border rounded"
            value={formData.salary}
            onChange={(e) => setFormData({ ...formData, salary: e.target.value })}
            required
          />
        </div>

        <div className="mb-4">
          <label className="block text-gray-700 font-bold mb-2">Department</label>
          <select
            className="w-full p-2 border rounded"
            value={formData.departmentId}
            onChange={(e) => setFormData({ ...formData, departmentId: e.target.value })}
            required
          >
            <option value="">Select Department</option>
            {departments.map((d) => (
              <option key={d.id} value={d.id}>
                {d.name}
              </option>
            ))}
          </select>
        </div>

        <div className="mb-6">
          <label className="flex items-center cursor-pointer">
            <input 
              type="checkbox" 
              checked={formData.isActive}
              onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
              className="mr-2 h-4 w-4"
            />
            <span className="text-gray-700">Active Account (Can Login)</span>
          </label>
        </div>

        <div className="flex gap-4">
            <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
            Update Employee
            </button>
            <button type="button" onClick={() => navigate('/employees')} className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600">
            Cancel
            </button>
        </div>
      </form>
    </div>
  );
};

export default EditEmployee;