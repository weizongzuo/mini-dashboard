import "server-only";
import { initTRPC } from "@trpc/server";

type Issue = { path?: ReadonlyArray<PropertyKey | { key: PropertyKey }>; message: string };

/** 入力バリデーションエラーをフィールド単位のメッセージに変換する */
function toFieldErrors(cause: unknown): Record<string, string> | null {
  const issues = (cause as { issues?: Issue[] } | undefined)?.issues;
  if (!Array.isArray(issues)) return null;
  const out: Record<string, string> = {};
  for (const issue of issues) {
    const first = issue.path?.[0];
    const key = typeof first === "object" ? String(first.key) : String(first ?? "");
    if (key && !out[key]) out[key] = issue.message;
  }
  return out;
}

const t = initTRPC.create({
  errorFormatter({ shape, error }) {
    return {
      ...shape,
      data: {
        ...shape.data,
        fieldErrors: error.code === "BAD_REQUEST" ? toFieldErrors(error.cause) : null,
      },
    };
  },
});

export const router = t.router;
export const publicProcedure = t.procedure;
