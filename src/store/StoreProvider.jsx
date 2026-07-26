"use client";

import { Provider } from "react-redux";
import { store } from "./store";

/**
 * Wraps the app with the Redux store on the client.
 * Used in src/app/layout.js.
 */
export default function StoreProvider({ children }) {
  return <Provider store={store}>{children}</Provider>;
}
