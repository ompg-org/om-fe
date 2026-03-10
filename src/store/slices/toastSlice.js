import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  isOpen: false,
  message: "",
  description: "",
};

export const toastSlice = createSlice({
  name: "toast",
  initialState,
  reducers: {
    showToast: (state, action) => {
      state.isOpen = true;
      state.message = action.payload.message;
      state.description = action.payload.description;
      state.type = action.payload.type;
    },
    hideToast: (state) => {
      state.isOpen = false;
      state.message = "";
      state.description = "";
    },
  },
});

// Extract the action creators object and the reducer
const { actions, reducer } = toastSlice;
// Extract and export each action creator by name
export const { showToast, hideToast } = actions;
// Export the reducer, either as a default or named export
export default reducer;
