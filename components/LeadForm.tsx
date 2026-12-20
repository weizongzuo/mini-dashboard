"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { isTRPCClientError } from "@trpc/client";
import { leadSchema, type LeadInput } from "@/lib/schema";
import { useTRPC } from "@/lib/trpc/client";
import type { Lead } from "@/server/leadStore";
import styles from "@/app/leads/page.module.css";

const yen = new Intl.NumberFormat("ja-JP", { style: "currency", currency: "JPY" });
const dateTime = new Intl.DateTimeFormat("ja-JP", { dateStyle: "short", timeStyle: "medium" });

const FIELDS = [
  { key: "name", label: "氏名", type: "text", autoComplete: "name", placeholder: "山田 太郎" },
  { key: "email", label: "メールアドレス", type: "email", autoComplete: "email", placeholder: "taro@example.com" },
  { key: "company", label: "会社名", type: "text", autoComplete: "organization", placeholder: "サンプル株式会社" },
] as const;

const FIELD_KEYS = ["name", "email", "company", "budget"] as const;

export default function LeadForm() {
  const trpc = useTRPC();
  const queryClient = useQueryClient();
  const [submitted, setSubmitted] = useState<Lead | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  const createLead = useMutation(
    trpc.leads.create.mutationOptions({
      onSuccess: () =>
        // 一覧を再取得させる
        queryClient.invalidateQueries({ queryKey: trpc.leads.list.queryKey() }),
    }),
  );

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<LeadInput>({
    resolver: zodResolver(leadSchema),
    reValidateMode: "onBlur",
  });

  const onSubmit = async (data: LeadInput) => {
    setFormError(null);
    try {
      const lead = await createLead.mutateAsync(data);
      setSubmitted(lead);
    } catch (err) {
      // サーバー側のバリデーションエラーは該当フィールドに表示する
      const fieldErrors = isTRPCClientError(err) ? err.data?.fieldErrors : null;
      let mapped = false;
      if (fieldErrors) {
        for (const key of FIELD_KEYS) {
          const message = fieldErrors[key];
          if (message) {
            setError(key, { type: "server", message });
            mapped = true;
          }
        }
      }
      if (!mapped) setFormError("送信に失敗しました。時間をおいて再度お試しください。");
    }
  };

  if (submitted) {
    return (
      <div className={styles.card} role="status">
        <p className={styles.success}>送信しました</p>
        <table className={styles.table}>
          <tbody>
            <tr><th>ID</th><td>{submitted.id}</td></tr>
            <tr><th>登録日時</th><td>{dateTime.format(new Date(submitted.createdAt))}</td></tr>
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
      {formError && (
        <p className={styles.formError} role="alert">
          {formError}
        </p>
      )}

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
        {isSubmitting ? "送信中…" : "送信する"}
      </button>
    </form>
  );
}
