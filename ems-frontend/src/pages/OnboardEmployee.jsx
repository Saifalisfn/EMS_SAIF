import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { useDispatch, useSelector } from 'react-redux';
import { getDepartments } from '../features/department/departmentSlice';

const OnboardEmployee = () => {
  const dispatch = useDispatch();
  const { departments } = useSelector((state) => state.departments);

  useEffect(() => { dispatch(getDepartments()) }, [dispatch]);

  const [formData, setFormData] = useState({
    name: '', email: '', password: '', role: 'EMPLOYEE',
    designation: '', salary: '', joinDate: '', departmentId: ''
  });

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/auth/onboard', formData);
      alert('Employee Onboarded Successfully');
      setFormData({
        name: '', email: '', password: '', role: 'EMPLOYEE',
        designation: '', salary: '', joinDate: '', departmentId: ''
      });
    } catch (error) {
      alert(error.response?.data?.message || 'Error');
    }
  };

  return (
    <div className="max-w-2xl mx-auto bg-white p-8 rounded shadow">
      <h2 className="text-2xl font-bold mb-6">Onboard New Employee</h2>
      <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4">
        <input name="name" placeholder="Full Name" onChange={handleChange} value={formData.name} className="p-2 border rounded" required />
        <input name="email" type="email" placeholder="Email" onChange={handleChange} value={formData.email} className="p-2 border rounded" required />
        <input name="password" type="password" placeholder="Initial Password" onChange={handleChange} value={formData.password} className="p-2 border rounded" required />
        
        <select name="role" onChange={handleChange} value={formData.role} className="p-2 border rounded">
          <option value="EMPLOYEE">Employee</option>
          <option value="MANAGER">Manager</option>
          <option value="HR">HR</option>
          <option value="SUPER_ADMIN">Super Admin</option>
        </select>

        <input name="designation" placeholder="Designation" onChange={handleChange} value={formData.designation} className="p-2 border rounded" required />
        <input name="salary" type="number" placeholder="Salary" onChange={handleChange} value={formData.salary} className="p-2 border rounded" required />
        <input name="joinDate" type="date" onChange={handleChange} value={formData.joinDate} className="p-2 border rounded" required />
        
        <select name="departmentId" onChange={handleChange} value={formData.departmentId} className="p-2 border rounded" required>
          <option value="">Select Department</option>
          {departments.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}
        </select>

        <button type="submit" className="col-span-2 bg-blue-600 text-white p-3 rounded mt-4">Onboard Employee</button>
      </form>
    </div>
  );
};

export default OnboardEmployee;