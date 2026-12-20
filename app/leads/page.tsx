import type { Metadata } from "next";
import Link from "next/link";
import LeadForm from "@/components/LeadForm";
import LeadList from "@/components/LeadList";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "リード登録",
};

export default function LeadsPage() {
  return (
    <main className={styles.main}>
      <header className={styles.header}>
        <h1>広告リード登録</h1>
        <Link href="/">← ダッシュボードへ戻る</Link>
      </header>
      <LeadForm />
      <LeadList />
    </main>
  );
}
