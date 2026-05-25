import type { Currency } from "../types";
import { todayRatesConfig } from "../config/todayRatesConfig";

interface TodayRatesCurrencyRowProps {
  currency: Currency;
}

export const TodayRatesCurrencyRow = ({
  currency,
}: TodayRatesCurrencyRowProps) => {
  return (
    <div className="today-rates__row">
      <div className="today-rates__code">{currency.code}</div>
      <div className="today-rates__name">{currency.name}</div>
      <div className="today-rates__rate">
        {currency.rateToUSD.toFixed(todayRatesConfig.display.rateDecimalPlaces)}
      </div>
    </div>
  );
};
