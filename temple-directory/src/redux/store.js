import { configureStore } from "@reduxjs/toolkit";
import templeReducer from "./templeSlice";
import planReducer from "./planSlice";

export const store = configureStore({
  reducer: {
    temples: templeReducer,
    plan: planReducer
  }
});