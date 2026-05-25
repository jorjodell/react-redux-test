import type { RootState } from "../../../../store";

export const selectRates = (state: RootState) => state.todayRates.rates;

export const selectLoading = (state: RootState) => state.todayRates.loading;

export const selectError = (state: RootState) => state.todayRates.error;

export const selectHistory = (state: RootState) => state.todayRates.history;

export const selectCurrencyHistory = (code: string) => (state: RootState) =>
  state.todayRates.history[code];
