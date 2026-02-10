import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getDepartments, createDepartment } from '../features/department/departmentSlice';

const Departments = () => {
  const dispatch = useDispatch();
  const { departments } = useSelector((state) => state.departments);
  const [newDept, setNewDept] = useState({ name: '', description: '' });

  useEffect(() => {
    dispatch(getDepartments());
  }, [dispatch]);

  const handleAdd = (e) => {
    e.preventDefault();
    dispatch(createDepartment(newDept));
    setNewDept({ name: '', description: '' });
  };

  return (
    <div className="flex gap-6">
      <div className="w-2/3">
        <h2 className="text-2xl font-bold mb-4">Departments</h2>
        <div className="bg-white shadow rounded p-4">
          <ul>
            {departments.map((dept) => (
              <li key={dept.id} className="border-b py-3 flex justify-between">
                <div>
                  <p className="font-bold">{dept.name}</p>
                  <p className="text-sm text-gray-500">{dept.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="w-1/3">
        <h2 className="text-xl font-bold mb-4">Add Department</h2>
        <form onSubmit={handleAdd} className="bg-white p-4 shadow rounded">
          <input 
            className="w-full p-2 border rounded mb-3" 
            placeholder="Name" 
            value={newDept.name}
            onChange={(e) => setNewDept({...newDept, name: e.target.value})}
            required
          />
          <textarea 
            className="w-full p-2 border rounded mb-3" 
            placeholder="Description"
            value={newDept.description}
            onChange={(e) => setNewDept({...newDept, description: e.target.value})}
          />
          <button className="w-full bg-blue-600 text-white p-2 rounded">Add</button>
        </form>
      </div>
    </div>
  );
};

export default Departments;