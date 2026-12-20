"use client";

import { useQuery } from "@tanstack/react-query";
import { useTRPC } from "@/lib/trpc/client";
import styles from "@/app/leads/page.module.css";

const yen = new Intl.NumberFormat("ja-JP", { style: "currency", currency: "JPY" });
const dateTime = new Intl.DateTimeFormat("ja-JP", { dateStyle: "short", timeStyle: "medium" });

export default function LeadList() {
  const trpc = useTRPC();
  const { data, isPending, isError } = useQuery(trpc.leads.list.queryOptions());

  return (
    <section className={styles.listCard}>
      <h2>登録済みリード{data ? `（${data.length}件）` : ""}</h2>

      {isPending ? (
        <p className={styles.muted}>読み込み中…</p>
      ) : isError ? (
        <p className={styles.formError}>一覧の取得に失敗しました</p>
      ) : data.length === 0 ? (
        <p className={styles.muted}>まだ登録がありません</p>
      ) : (
        <div className={styles.tableScroll}>
          <table className={styles.listTable}>
            <thead>
              <tr>
                <th>登録日時</th>
                <th>氏名</th>
                <th>会社名</th>
                <th>メールアドレス</th>
                <th className={styles.num}>予算</th>
              </tr>
            </thead>
            <tbody>
              {data.map((lead) => (
                <tr key={lead.id}>
                  <td>{dateTime.format(new Date(lead.createdAt))}</td>
                  <td>{lead.name}</td>
                  <td>{lead.company}</td>
                  <td>{lead.email}</td>
                  <td className={styles.num}>{yen.format(lead.budget)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
