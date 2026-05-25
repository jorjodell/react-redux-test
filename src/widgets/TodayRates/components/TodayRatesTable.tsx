import type { Currency } from "../types";
import { TodayRatesCurrencyRow } from "./TodayRatesCurrencyRow";

interface TodayRatesTableProps {
  rates: Currency[];
}

export const TodayRatesTable = ({ rates }: TodayRatesTableProps) => {
  return (
    <div className="today-rates__table">
      <div className="today-rates__header">
        <div>Code</div>
        <div>Currency Name</div>
        <div className="today-rates__header-rate">Rate (USD)</div>
      </div>
      {rates.map((currency) => (
        <TodayRatesCurrencyRow key={currency.code} currency={currency} />
      ))}
    </div>
  );
};
