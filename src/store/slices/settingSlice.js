import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

import { SettingService } from "@/services";

const initialState = {};

export const fetchSettings = createAsyncThunk("settings/fetch", async () => {
  const response = await SettingService.get();
  return response.data;
});

export const settingSlice = createSlice({
  name: "settings",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(fetchSettings.fulfilled, (state, action) => {
      return { ...state, ...action.payload };
    });
  },
});

// Extract the action creators object and the reducer
const { actions, reducer } = settingSlice;
// Extract and export each action creator by name
export const {} = actions;
// Export the reducer, either as a default or named export
export default reducer;
