import Link from "next/link";
import { getMockData } from "@/lib/mockData";
import KpiSummary from "@/components/KpiSummary";
import ImpressionsClicksChart from "@/components/ImpressionsClicksChart";
import CtrChart from "@/components/CtrChart";
import styles from "./page.module.css";

// 服务端组件：在服务端生成模拟数据，再以 props 传给客户端图表组件
export default function Page() {
  const { campaign, days } = getMockData();
  const range = `${days[0].date} ~ ${days[days.length - 1].date}`;

  return (
    <main className={styles.main}>
      <header className={styles.header}>
        <div className={styles.titleRow}>
          <h1>营销看板</h1>
          <Link href="/leads">リード登録 →</Link>
        </div>
        <p>
          {campaign} · {range}
        </p>
      </header>

      <KpiSummary data={days} />

      <section className={styles.card}>
        <h2>曝光量 &amp; 点击量</h2>
        <ImpressionsClicksChart data={days} />
      </section>

      <section className={styles.card}>
        <h2>点击率 CTR</h2>
        <CtrChart data={days} />
      </section>
    </main>
  );
}
