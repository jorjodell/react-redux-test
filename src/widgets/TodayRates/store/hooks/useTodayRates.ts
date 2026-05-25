import { useEffect, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch } from "../../../../store";
import {
  selectRates,
  selectLoading,
  selectError,
} from "../selectors/todayRatesSelectors";
import { fetchTodayRates } from "../services/todayRatesServices";

export const useTodayRates = () => {
  const dispatch = useDispatch<AppDispatch>();
  const rates = useSelector(selectRates);
  const loading = useSelector(selectLoading);
  const error = useSelector(selectError);

  const refetch = useCallback(() => {
    dispatch(fetchTodayRates());
  }, [dispatch]);

  useEffect(() => {
    dispatch(fetchTodayRates());
  }, [dispatch]);

  return { rates, loading, error, refetch };
};
