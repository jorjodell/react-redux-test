import { useTodayRates } from "../store/hooks/useTodayRates";
import { TodayRatesTable } from "./TodayRatesTable";
import "../styles/todayRates.scss";

export const TodayRates = () => {
  const { rates, loading, error } = useTodayRates();

  if (loading) {
    return <div className="today-rates__loading">Loading today's rates...</div>;
  }

  if (error) {
    return <div className="today-rates__error">{error}</div>;
  }

  return (
    <div className="today-rates">
      <h1 className="today-rates__title">Today Rates</h1>
      <TodayRatesTable rates={rates} />
    </div>
  );
};
