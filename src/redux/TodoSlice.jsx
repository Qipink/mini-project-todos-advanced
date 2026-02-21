import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API_URL = 'https://jsonplaceholder.typicode.com/todos';

// --- THUNK (Kurir Data) ---

// 1. Ambil Data
export const getTodos = createAsyncThunk('todos/getTodos', async () => {
  const response = await axios.get(`${API_URL}?_limit=5`);
  return response.data;
});

// 2. Tambah Data
export const addTodo = createAsyncThunk('todos/addTodo', async (text) => {
  const newTodo = { title: text, completed: false, userId: 1 };
  const response = await axios.post(API_URL, newTodo);
  // Karena API palsu selalu return ID sama, kita pakai Date.now() biar unik
  return { ...response.data, id: Date.now() };
});

// 3. Hapus Data
export const deleteTodo = createAsyncThunk('todos/deleteTodo', async (id) => {
  await axios.delete(`${API_URL}/${id}`);
  return id;
});

// 4. Ubah Status (Selesai/Belum)
export const toggleTodo = createAsyncThunk('todos/toggleTodo', async (todo) => {
  if (todo.id > 200) {
    return { ...todo, completed: !todo.completed };
  }

  const response = await axios.put(`${API_URL}/${todo.id}`, {
    ...todo,
    completed: !todo.completed,
  });
  return response.data;
});

// --- SLICE (Pengelola State) ---
const todoSlice = createSlice({
  name: 'todos',
  initialState: {
    items: [],      // Tempat menampung list todo
    loading: false, // Status loading
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getTodos.pending, (state) => {
        state.loading = true;
      })
      .addCase(getTodos.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(addTodo.fulfilled, (state, action) => {
        state.items.unshift(action.payload); 
      })
      .addCase(deleteTodo.fulfilled, (state, action) => {
        state.items = state.items.filter((item) => item.id !== action.payload);
      })
      .addCase(toggleTodo.fulfilled, (state, action) => {
        const index = state.items.findIndex((item) => item.id === action.payload.id);
        if (index !== -1) state.items[index].completed = !state.items[index].completed;
      });
  },
});

export default todoSlice.reducer;