import { useEffect, useState } from "react";
import type { DashboardData, Metric, TrendPoint } from "./types";

interface UseDashboardDataResult {
  metrics: Metric[];
  trend: TrendPoint[];
  loading: boolean;
  error: Error | null;
}

const DATA_URL = `${import.meta.env.BASE_URL}data/sample.json`;

export function useDashboardData(): UseDashboardDataResult {
  const [data, setData] = useState<DashboardData | null>(null);
  const [error, setError] = useState<Error | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    fetch(DATA_URL)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json() as Promise<DashboardData>;
      })
      .then((payload) => {
        if (!cancelled) {
          setData(payload);
          setError(null);
        }
      })
      .catch((err) => {
        if (!cancelled) setError(err as Error);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return {
    metrics: data?.metrics ?? [],
    trend: data?.trend ?? [],
    loading,
    error,
  };
}
