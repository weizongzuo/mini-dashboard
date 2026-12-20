import "server-only";
import type { LeadInput } from "@/lib/schema";

export type Lead = LeadInput & {
  id: string;
  /** ISO 8601 文字列 */
  createdAt: string;
};

/**
 * インメモリ保存（デモ用）。サーバー再起動で消える。
 * 開発時の HMR でモジュールが再評価されても消えないよう globalThis に保持する。
 */
const g = globalThis as typeof globalThis & { __leads?: Lead[] };
const leads: Lead[] = (g.__leads ??= []);

export function addLead(input: LeadInput): Lead {
  const lead: Lead = {
    ...input,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
  };
  leads.push(lead);
  return lead;
}

/** 新しい順で返す */
export function listLeads(): Lead[] {
  return [...leads].reverse();
}
