"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { leadSchema, type LeadInput } from "@/lib/schema";
import styles from "@/app/leads/page.module.css";

const yen = new Intl.NumberFormat("ja-JP", { style: "currency", currency: "JPY" });

const FIELDS = [
  { key: "name", label: "氏名", type: "text", autoComplete: "name", placeholder: "山田 太郎" },
  { key: "email", label: "メールアドレス", type: "email", autoComplete: "email", placeholder: "taro@example.com" },
  { key: "company", label: "会社名", type: "text", autoComplete: "organization", placeholder: "サンプル株式会社" },
] as const;

export default function LeadForm() {
  const [submitted, setSubmitted] = useState<LeadInput | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<LeadInput>({
    resolver: zodResolver(leadSchema),
    reValidateMode: "onBlur",
  });

  // 現時点ではバックエンドに送信せず、画面に表示するだけ
  const onSubmit = (data: LeadInput) => {
    setSubmitted(data);
  };

  if (submitted) {
    return (
      <div className={styles.card} role="status">
        <p className={styles.success}>送信しました</p>
        <table className={styles.table}>
          <tbody>
            <tr><th>氏名</th><td>{submitted.name}</td></tr>
            <tr><th>メールアドレス</th><td>{submitted.email}</td></tr>
            <tr><th>会社名</th><td>{submitted.company}</td></tr>
            <tr><th>予算</th><td>{yen.format(submitted.budget)}</td></tr>
          </tbody>
        </table>
        <button
          type="button"
          className={styles.button}
          onClick={() => {
            reset();
            setSubmitted(null);
          }}
        >
          続けて登録する
        </button>
      </div>
    );
  }

  return (
    <form className={styles.card} onSubmit={handleSubmit(onSubmit)} noValidate>
      {FIELDS.map((f) => {
        const error = errors[f.key];
        return (
          <div key={f.key} className={styles.field}>
            <label htmlFor={f.key}>{f.label}</label>
            <input
              id={f.key}
              type={f.type}
              autoComplete={f.autoComplete}
              placeholder={f.placeholder}
              aria-invalid={error ? "true" : "false"}
              aria-describedby={error ? `${f.key}-error` : undefined}
              {...register(f.key)}
            />
            {error && (
              <p id={`${f.key}-error`} className={styles.error}>
                {error.message}
              </p>
            )}
          </div>
        );
      })}

      <div className={styles.field}>
        <label htmlFor="budget">予算（円）</label>
        <input
          id="budget"
          type="number"
          inputMode="numeric"
          min={0}
          step={1}
          placeholder="500000"
          aria-invalid={errors.budget ? "true" : "false"}
          aria-describedby={errors.budget ? "budget-error" : undefined}
          {...register("budget", { valueAsNumber: true })}
        />
        {errors.budget && (
          <p id="budget-error" className={styles.error}>
            {errors.budget.message}
          </p>
        )}
      </div>

      <button type="submit" className={styles.button} disabled={isSubmitting}>
        送信する
      </button>
    </form>
  );
}
