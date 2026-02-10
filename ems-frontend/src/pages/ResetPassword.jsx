import React, { useState } from 'react';
import api from '../services/api';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { updateUser } from '../features/auth/authSlice';

const ResetPassword = () => {
  const [passwords, setPasswords] = useState({ oldPassword: '', newPassword: '' });
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/auth/reset-password', passwords);
      dispatch(updateUser({ firstLogin: false }));
      alert('Password updated. Please login again or continue.');
      navigate('/');
    } catch (error) {
      alert(error.response?.data?.message || 'Error updating password');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form onSubmit={handleSubmit} className="bg-white p-8 rounded shadow w-96">
        <h2 className="text-xl font-bold mb-4">Reset Password</h2>
        <p className="mb-4 text-sm text-gray-600">You must change your password on first login.</p>
        <input 
          type="password" 
          placeholder="Old Password"
          className="w-full p-2 border rounded mb-4"
          onChange={(e) => setPasswords({...passwords, oldPassword: e.target.value})}
        />
        <input 
          type="password" 
          placeholder="New Password"
          className="w-full p-2 border rounded mb-4"
          onChange={(e) => setPasswords({...passwords, newPassword: e.target.value})}
        />
        <button className="w-full bg-green-600 text-white p-2 rounded">Update Password</button>
      </form>
    </div>
  );
};

export default ResetPassword;