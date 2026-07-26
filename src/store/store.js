import { configureStore } from "@reduxjs/toolkit";
import uiReducer from "./features/uiSlice";

/**
 * Central Redux store. Register new slice reducers here.
 * See https://redux.js.org/introduction/getting-started
 */
export const makeStore = () =>
  configureStore({
    reducer: {
      ui: uiReducer,
    },
    devTools: process.env.NODE_ENV !== "production",
  });

// Single shared store instance for the client.
export const store = makeStore();

export default store;
