import "server-only";
import type { DailyMetric, DashboardData } from "./types";

/**
 * 虚构的模拟数据，不对应任何真实公司或活动。
 * 使用固定种子的伪随机数（mulberry32），保证每次生成结果一致。
 */
function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const DAYS = 30;
const START_DATE = Date.UTC(2026, 10, 1); // 2026-11-01，固定起始日，避免依赖当前时间

export function getMockData(seed = 20261201): DashboardData {
  const rand = mulberry32(seed);
  const days: DailyMetric[] = [];

  for (let i = 0; i < DAYS; i++) {
    const date = new Date(START_DATE + i * 86_400_000);
    const weekday = date.getUTCDay();
    const weekendFactor = weekday === 0 || weekday === 6 ? 0.75 : 1;
    const trend = 1 + i * 0.012; // 缓慢上升的趋势

    const impressions = Math.round(
      42_000 * trend * weekendFactor * (0.85 + rand() * 0.3),
    );
    const baseCtr = 0.021 + Math.sin(i / 4) * 0.003 + (rand() - 0.5) * 0.004;
    const clicks = Math.round(impressions * baseCtr);

    days.push({
      date: date.toISOString().slice(0, 10),
      impressions,
      clicks,
      ctr: clicks / impressions,
    });
  }

  return { campaign: "示例活动 A（虚构数据）", days };
}
