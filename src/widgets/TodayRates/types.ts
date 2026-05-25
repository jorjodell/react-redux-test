export interface Currency {
  code: string;
  name: string;
  rateToUSD: number;
}

export interface HistoryDay {
  date: string;
  rateToUSD: number;
}

export interface CurrencyHistory {
  code: string;
  days: HistoryDay[];
}

export interface TodayRatesState {
  rates: Currency[];
  history: Record<string, CurrencyHistory>;
  loading: boolean;
  error: string | null;
}
