import { configureStore } from "@reduxjs/toolkit";
import todayRatesReducer from "./widgets/TodayRates/store/slices/todayRatesSlice";

export const store = configureStore({
  reducer: {
    todayRates: todayRatesReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
