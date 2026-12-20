export interface DailyMetric {
  /** YYYY-MM-DD */
  date: string;
  impressions: number;
  clicks: number;
  /** 点击率，0–1 之间的小数 */
  ctr: number;
}

export interface DashboardData {
  campaign: string;
  days: DailyMetric[];
}
