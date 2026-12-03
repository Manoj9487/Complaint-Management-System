import { configureStore } from "@reduxjs/toolkit";
import savedReducer from "../features/savedSlice";

export const store = configureStore({
  reducer: {
    saved: savedReducer
  }
});