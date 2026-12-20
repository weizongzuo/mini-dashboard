import type { DailyMetric } from "@/lib/types";
import styles from "@/app/page.module.css";

const fmt = new Intl.NumberFormat("zh-CN");

export default function KpiSummary({ data }: { data: DailyMetric[] }) {
  const impressions = data.reduce((s, d) => s + d.impressions, 0);
  const clicks = data.reduce((s, d) => s + d.clicks, 0);
  const ctr = impressions ? clicks / impressions : 0;

  const items = [
    { label: "总曝光量", value: fmt.format(impressions) },
    { label: "总点击量", value: fmt.format(clicks) },
    { label: "平均 CTR", value: `${(ctr * 100).toFixed(2)}%` },
  ];

  return (
    <section className={styles.kpis}>
      {items.map((it) => (
        <div key={it.label} className={styles.kpi}>
          <div className={styles.kpiLabel}>{it.label}</div>
          <div className={styles.kpiValue}>{it.value}</div>
        </div>
      ))}
    </section>
  );
}
