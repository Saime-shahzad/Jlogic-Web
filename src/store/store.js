
import { configureStore } from "@reduxjs/toolkit";
import contactReducer from "./submitContactForm.js";

export const store = configureStore({
  reducer: {
    contact: contactReducer,
  },
});
