import { createSlice } from "@reduxjs/toolkit";
import type { TodayRatesState } from "../../types";
import {
  fetchTodayRates,
  fetchCurrencyHistory,
} from "../services/todayRatesServices";

const initialState: TodayRatesState = {
  rates: [],
  history: {},
  loading: false,
  error: null,
};

const todayRatesSlice = createSlice({
  name: "todayRates",
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTodayRates.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTodayRates.fulfilled, (state, action) => {
        state.loading = false;
        state.rates = action.payload;
      })
      .addCase(fetchTodayRates.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message ?? "Failed to fetch rates";
      })
      .addCase(fetchCurrencyHistory.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCurrencyHistory.fulfilled, (state, action) => {
        state.loading = false;
        state.history[action.payload.code] = action.payload;
      })
      .addCase(fetchCurrencyHistory.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message ?? "Failed to fetch history";
      });
  },
});

export const { clearError } = todayRatesSlice.actions;
export default todayRatesSlice.reducer;
