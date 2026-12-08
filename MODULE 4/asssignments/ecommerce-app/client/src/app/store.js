import { configureStore } from "@reduxjs/toolkit";
import { authReducer } from "./authSlice.js";
import { productsApi } from "../features/products/productsApi.js";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    [productsApi.reducerPath]: productsApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(productsApi.middleware),
});
