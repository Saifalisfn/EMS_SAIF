import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../services/api';

export const getDepartments = createAsyncThunk('departments/getAll', async (_, thunkAPI) => {
  try {
    const response = await api.get('/departments');
    return response.data;
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response.data.message);
  }
});

export const createDepartment = createAsyncThunk('departments/create', async (data, thunkAPI) => {
    try {
      const response = await api.post('/departments', data);
      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response.data.message);
    }
});

const departmentSlice = createSlice({
  name: 'departments',
  initialState: { departments: [], isLoading: false },
  extraReducers: (builder) => {
    builder
      .addCase(getDepartments.fulfilled, (state, action) => {
        state.departments = action.payload;
      })
      .addCase(createDepartment.fulfilled, (state, action) => {
        state.departments.push(action.payload);
      });
  },
});

export default departmentSlice.reducer;