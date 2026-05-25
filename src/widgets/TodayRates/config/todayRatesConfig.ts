export const todayRatesConfig = {
  api: {
    minDelay: 200,
    maxDelay: 600,
  },
  history: {
    daysCount: 14,
  },
  display: {
    rateDecimalPlaces: 4,
    maxWidth: 800,
  },
} as const;
