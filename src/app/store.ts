import { configureStore } from "@reduxjs/toolkit";
import clientsReducer from "../features/clients/clientsSlice";
import alertReducer from "../features/alert/alertSlice";

// 1. Crear el store y registrar los reducers
export const store = configureStore({
  reducer: {
    clients: clientsReducer, 
    alert: alertReducer, 

  },
});

// 2. Tipos para TypeScript
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
