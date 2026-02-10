import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../services/api';

export const getAttendanceHistory = createAsyncThunk('attendance/getHistory', async (_, thunkAPI) => {
  try {
    const response = await api.get('/attendance');
    return response.data;
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response.data.message);
  }
});

const attendanceSlice = createSlice({
  name: 'attendance',
  initialState: { records: [], isLoading: false },
  extraReducers: (builder) => {
    builder
      .addCase(getAttendanceHistory.pending, (state) => { state.isLoading = true; })
      .addCase(getAttendanceHistory.fulfilled, (state, action) => {
        state.isLoading = false;
        state.records = action.payload;
      });
  },
});

export default attendanceSlice.reducer;