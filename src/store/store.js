import {
  configureStore,
  createSlice,
  createAsyncThunk,
} from "@reduxjs/toolkit";

export const getTodos = createAsyncThunk("todos/get", async () => {
  const res = await fetch("https://jsonplaceholder.typicode.com/todos");
  const data = await res.json();
  return data;
});

const todosSlice = createSlice({
  name: "todos",
  initialState: { items: [], loading: false },
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(getTodos.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(getTodos.fulfilled, (state, action) => {
      state.loading = false;
      state.items = action.payload;
    });
  },
});

export const getUsers = createAsyncThunk("users/get", async () => {
  const res = await fetch("https://jsonplaceholder.typicode.com/users");
  const data = await res.json();
  return data;
});

const usersSlice = createSlice({
  name: "users",
  initialState: { items: [], loading: false },
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(getUsers.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(getUsers.fulfilled, (state, action) => {
      state.loading = false;
      state.items = action.payload;
    });
  },
});

export const getPhotos = createAsyncThunk("photos/get", async () => {
  const res = await fetch(
    "https://jsonplaceholder.typicode.com/photos?_limit=200",
  );
  const data = await res.json();
  return data;
});

const photosSlice = createSlice({
  name: "photos",
  initialState: { items: [], loading: false },
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(getPhotos.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(getPhotos.fulfilled, (state, action) => {
      state.loading = false;
      state.items = action.payload;
    });
  },
});

const store = configureStore({
  reducer: {
    todos: todosSlice.reducer,
    users: usersSlice.reducer,
    photos: photosSlice.reducer,
  },
});

export default store;
