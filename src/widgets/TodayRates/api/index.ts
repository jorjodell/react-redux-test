import type { Currency, CurrencyHistory } from "../types";
import { CURRENCIES } from "../constants";
import { todayRatesConfig } from "../config/todayRatesConfig";
import { getTodayDateString, getLastNDays } from "../utils/dateUtils";
import { getDeterministicRate } from "../utils/ratesUtils";

const delay = (): Promise<void> => {
  const { minDelay, maxDelay } = todayRatesConfig.api;
  return new Promise((resolve) =>
    setTimeout(resolve, minDelay + Math.random() * (maxDelay - minDelay))
  );
};

export const getTodayRates = async (): Promise<Currency[]> => {
  await delay();
  const today = getTodayDateString();
  return CURRENCIES.map((c) => ({
    ...c,
    rateToUSD: getDeterministicRate(c.code, today),
  }));
};

export const getCurrencyHistory = async (
  code: string
): Promise<CurrencyHistory> => {
  await delay();
  const days = getLastNDays(todayRatesConfig.history.daysCount).map((date) => ({
    date,
    rateToUSD: getDeterministicRate(code, date),
  }));
  return { code, days };
};
