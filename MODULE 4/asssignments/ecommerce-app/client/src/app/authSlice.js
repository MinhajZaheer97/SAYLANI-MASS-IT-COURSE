import { createSlice } from "@reduxjs/toolkit";

const authSlice = createSlice({
  name: "auth",
  initialState: {
    session: null,
    loading: true,
  },
  reducers: {
    setSession(state, action) {
      state.session = action.payload;
      state.loading = false;
    },
  },
});

export const { setSession } = authSlice.actions;
export const authReducer = authSlice.reducer;
