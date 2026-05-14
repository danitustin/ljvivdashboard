export interface Metric {
  label: string;
  value: string | number;
  delta?: number;
}

export interface TrendPoint {
  label: string;
  value: number;
}

export interface DashboardData {
  metrics: Metric[];
  trend: TrendPoint[];
}
