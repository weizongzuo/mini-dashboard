import { z } from "zod";

/**
 * 広告リード登録のバリデーションスキーマ。
 * フロントエンド（React Hook Form）とバックエンドの両方で共有するため、
 * React やサーバー専用モジュールには依存させないこと。
 */

export const BUDGET_MAX = 100_000_000; // 1億円

export const leadSchema = z.object({
  name: z
    .string({ error: "氏名を入力してください" })
    .trim()
    .min(1, { error: "氏名を入力してください" })
    .max(50, { error: "氏名は50文字以内で入力してください" }),

  email: z
    .string({ error: "メールアドレスを入力してください" })
    .trim()
    .min(1, { error: "メールアドレスを入力してください" })
    .pipe(z.email({ error: "メールアドレスの形式が正しくありません" })),

  company: z
    .string({ error: "会社名を入力してください" })
    .trim()
    .min(1, { error: "会社名を入力してください" })
    .max(100, { error: "会社名は100文字以内で入力してください" }),

  /** 予算（円） */
  budget: z
    .number({ error: "予算を数値で入力してください" })
    .int({ error: "予算は整数で入力してください" })
    .min(0, { error: "予算は0円以上で入力してください" })
    .max(BUDGET_MAX, { error: "予算は1億円以下で入力してください" }),
});

export type LeadInput = z.infer<typeof leadSchema>;
