import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getAttendanceHistory } from '../features/attendance/attendanceSlice';
import api from '../services/api';

const Attendance = () => {
  const dispatch = useDispatch();
  const { records } = useSelector((state) => state.attendance);

  useEffect(() => {
    dispatch(getAttendanceHistory());
  }, [dispatch]);

  const handlePunchIn = async () => {
    try { await api.post('/attendance/punch-in'); dispatch(getAttendanceHistory()); }
    catch(e) { alert(e.response?.data?.message); }
  };

  const handlePunchOut = async () => {
    try { await api.post('/attendance/punch-out'); dispatch(getAttendanceHistory()); }
    catch(e) { alert(e.response?.data?.message); }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Attendance</h2>
        <div className="space-x-4">
          <button onClick={handlePunchIn} className="bg-green-600 text-white px-4 py-2 rounded">Punch In</button>
          <button onClick={handlePunchOut} className="bg-orange-600 text-white px-4 py-2 rounded">Punch Out</button>
        </div>
      </div>

      <div className="bg-white shadow rounded overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-200">
            <tr>
              <th className="p-4">Date</th>
              <th className="p-4">Punch In</th>
              <th className="p-4">Punch Out</th>
              <th className="p-4">Status</th>
            </tr>
          </thead>
          <tbody>
            {records.map((rec) => (
              <tr key={rec.id} className="border-b">
                <td className="p-4">{rec.date}</td>
                <td className="p-4">{rec.punchIn ? new Date(rec.punchIn).toLocaleTimeString() : '-'}</td>
                <td className="p-4">{rec.punchOut ? new Date(rec.punchOut).toLocaleTimeString() : '-'}</td>
                <td className="p-4">{rec.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Attendance;