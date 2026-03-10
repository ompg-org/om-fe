import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

import { UserService } from "@/services";

const initialState = {};

export const me = createAsyncThunk("user/me", async () => {
  const response = await UserService.me();
  return response.data;
});

export const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    clearUser: () => {
      return initialState;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(me.fulfilled, (state, action) => {
      return { ...state, ...action.payload };
    });
  },
});

// Extract the action creators object and the reducer
const { actions, reducer } = userSlice;
// Extract and export each action creator by name
export const { clearUser } = actions;
// Export the reducer, either as a default or named export
export default reducer;
