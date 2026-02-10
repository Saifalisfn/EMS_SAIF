// This is for the Initial Super Admin only
import React, { useState } from 'react';
import api from '../services/api';
import { useNavigate } from 'react-router-dom';

const Register = () => {
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/auth/register', formData);
      alert('Admin registered! Please login.');
      navigate('/login');
    } catch (error) {
      alert(error.response?.data?.message || 'Error');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form onSubmit={handleSubmit} className="bg-white p-8 rounded shadow w-96">
        <h2 className="text-xl font-bold mb-4">Admin Registration</h2>
        <input className="w-full p-2 border rounded mb-4" placeholder="Name" onChange={e => setFormData({...formData, name: e.target.value})} />
        <input className="w-full p-2 border rounded mb-4" type="email" placeholder="Email" onChange={e => setFormData({...formData, email: e.target.value})} />
        <input className="w-full p-2 border rounded mb-4" type="password" placeholder="Password" onChange={e => setFormData({...formData, password: e.target.value})} />
        <button className="w-full bg-blue-600 text-white p-2 rounded">Register Admin</button>
      </form>
    </div>
  );
};

export default Register;