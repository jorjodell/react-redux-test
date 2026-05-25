import { createAsyncThunk } from "@reduxjs/toolkit";
import { getTodayRates, getCurrencyHistory } from "../../api";
import type { Currency, CurrencyHistory } from "../../types";

export const fetchTodayRates = createAsyncThunk<Currency[]>(
  "todayRates/fetchTodayRates",
  async () => {
    return await getTodayRates();
  }
);

export const fetchCurrencyHistory = createAsyncThunk<CurrencyHistory, string>(
  "todayRates/fetchCurrencyHistory",
  async (code) => {
    return await getCurrencyHistory(code);
  }
);
