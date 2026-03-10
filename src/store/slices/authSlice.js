import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

import { AuthService } from "@/services";

const initialState = {
  token: "",
};

export const login = createAsyncThunk(
  "auth/login",
  async (data, { rejectWithValue }) => {
    try {
      const response = await AuthService.login(data);
      return response.data;
    } catch ({ response }) {
      return rejectWithValue(response?.data);
    }
  }
);

export const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setToken: (state, action) => {
      state.token = action.payload;
    },
    logout: (state, action) => {
      state.token = "";
    },
  },
  extraReducers: (builder) => {
    builder.addCase(login.fulfilled, (state, action) => {
      state.token = action.payload.key;
    });
  },
});

// Extract the action creators object and the reducer
const { actions, reducer } = authSlice;
// Extract and export each action creator by name
export const { setToken, logout } = actions;
// Export the reducer, either as a default or named export
export default reducer;
