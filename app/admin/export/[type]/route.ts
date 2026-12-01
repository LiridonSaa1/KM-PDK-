import { FORMS, readEntries, type FormType } from "@/lib/store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(_req: Request, ctx: { params: Promise<{ type: string }> }) {
  const { type } = await ctx.params;
  if (!(type in FORMS)) return new Response("Not found", { status: 404 });
  const cols = ["date", ...FORMS[type as FormType].fields, "foto"];
  const q = (v: unknown) => `"${String(v ?? "").replace(/"/g, '""')}"`;
  const csv = "﻿" + cols.join(",") + "\n" + (await readEntries(type as FormType)).map((r) => cols.map((c) => q(r[c])).join(",")).join("\n");
  return new Response(csv, { headers: { "Content-Type": "text/csv; charset=utf-8", "Content-Disposition": `attachment; filename="${type}.csv"` } });
}
