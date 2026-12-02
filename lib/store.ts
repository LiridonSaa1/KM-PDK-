import "server-only";
import crypto from "node:crypto";
import { poll as pollContent } from "@/content/site";
import { db, supabaseConfigured, UPLOADS_BUCKET } from "@/lib/supabase";

/* =====================================================================
   RUAJTJA E FORMULARËVE NË SUPABASE
   Tabela "submissions" (shih supabase/schema.sql): raportimet, mesazhet, vullnetarët.
   Fotot e qytetarëve shkojnë në bucket-in privat "uploads".
   ===================================================================== */

export const FORMS = {
  problem: { label: "Problemet nga terreni", fields: ["kategoria", "komuna", "fshati", "vendndodhja", "pershkrimi", "emri", "telefoni"], required: ["kategoria", "komuna", "pershkrimi", "telefoni"] },
  volunteer: { label: "Vullnetarët", fields: ["emri", "telefoni", "komuna", "ndihma"], required: ["emri", "telefoni", "komuna"] },
  security: { label: "Siguria publike", fields: ["sherbimi", "lloji", "emri", "telefoni", "komuna", "njesia", "kerkesa"], required: ["sherbimi", "lloji", "telefoni", "kerkesa"] },
  contact: { label: "Mesazhet", fields: ["emri", "email", "telefoni", "profesioni", "komuna", "fshati", "mesazhi", "njoftime"], required: ["emri", "email", "mesazhi"] },
} as const;
export type FormType = keyof typeof FORMS;
export type Entry = Record<string, string> & { id: string; date: string };
export type ReportStatusValue = "i ri" | "në shqyrtim" | "zgjidhur" | "refuzuar";

type Row = { id: string; type: FormType; data: Record<string, string>; photo: string | null; status: ReportStatusValue; note: string; created_at: string; updated_at: string };

/** Ruan një formular; kthen id-në e re. */
export async function appendEntry(type: FormType, data: Record<string, string>, photo?: string | null): Promise<string> {
  const { data: row, error } = await db().from("submissions").insert({ type, data, photo: photo ?? null }).select("id").single();
  if (error) throw new Error(`submissions insert: ${error.message}`);
  return row.id as string;
}

/** Të gjitha dërgimet e një lloji, nga më i vjetri te më i riu. Pa Supabase: listë bosh. */
export async function readEntries(type: FormType): Promise<Entry[]> {
  if (!supabaseConfigured()) return [];
  const { data, error } = await db().from("submissions").select("*").eq("type", type).order("created_at", { ascending: true });
  if (error) throw new Error(`submissions select: ${error.message}`);
  return (data as Row[]).map((r) => ({
    ...r.data,
    id: r.id,
    date: r.created_at,
    foto: r.photo ?? "",
    status: r.status,
    note: r.note,
    updated: r.updated_at,
  }));
}

/** Vetëm numri i rreshtave (pa i shkarkuar), për përmbledhjen e panelit. */
export async function countEntries(type: FormType, status?: ReportStatusValue): Promise<number> {
  if (!supabaseConfigured()) return 0;
  let q = db().from("submissions").select("id", { count: "exact", head: true }).eq("type", type);
  if (status) q = q.eq("status", status);
  const { count, error } = await q;
  if (error) { console.error(`count ${type}:`, error.message); return 0; }
  return count ?? 0;
}

export async function setSubmissionStatus(id: string, status: ReportStatusValue, note: string) {
  const { error } = await db().from("submissions").update({ status, note, updated_at: new Date().toISOString() }).eq("id", id).eq("type", "problem");
  if (error) throw new Error(`submissions update: ${error.message}`);
}

/* ---------- Fotot e qytetarëve (private) ---------- */
const PHOTO_EXT: Record<string, string> = { "image/jpeg": ".jpg", "image/png": ".png", "image/webp": ".webp", "image/heic": ".heic", "image/heif": ".heif" };
export const PHOTO_TYPES = PHOTO_EXT;

export async function uploadCitizenPhoto(file: File): Promise<string> {
  const name = `${Date.now()}-${crypto.randomBytes(6).toString("hex")}${PHOTO_EXT[file.type] ?? ".img"}`;
  const { error } = await db().storage.from(UPLOADS_BUCKET).upload(name, Buffer.from(await file.arrayBuffer()), { contentType: file.type, upsert: false });
  if (error) throw new Error(`uploads: ${error.message}`);
  return name;
}

export async function downloadCitizenPhoto(name: string): Promise<{ body: ArrayBuffer; type: string } | null> {
  const { data, error } = await db().storage.from(UPLOADS_BUCKET).download(name);
  if (error || !data) return null;
  return { body: await data.arrayBuffer(), type: data.type || "application/octet-stream" };
}

/* ---------- Sondazhi ---------- */
const ipHash = (ip: string) => crypto.createHash("sha256").update("km:" + ip).digest("hex").slice(0, 16);

export async function pollResult(voter?: string) {
  const n = pollContent.options.length;
  const counts = Array(n).fill(0) as number[];
  let mine: number | null = null;
  if (supabaseConfigured()) {
    const { data, error } = await db().from("poll_votes").select("voter, option");
    if (error) throw new Error(`poll select: ${error.message}`);
    for (const v of data as { voter: string; option: number }[]) {
      if (v.option < n) counts[v.option]++;
      if (voter && v.voter === voter) mine = v.option;
    }
  }
  return { counts, total: counts.reduce((a, b) => a + b, 0), mine };
}

export async function castVote(voter: string, ip: string, option: number): Promise<{ ok: boolean; error?: string }> {
  const sb = db();
  const { data: existing } = await sb.from("poll_votes").select("voter").eq("voter", voter).maybeSingle();
  if (existing) return { ok: true };
  const h = ipHash(ip);
  const { count } = await sb.from("poll_votes").select("voter", { count: "exact", head: true }).eq("ip_hash", h);
  if ((count ?? 0) >= 5) return { ok: false, error: "Nga ky rrjet është votuar tashmë." };
  const { error } = await sb.from("poll_votes").insert({ voter, option, ip_hash: h });
  if (error && error.code !== "23505") throw new Error(`poll insert: ${error.message}`); // 23505 = votoi njëkohësisht
  return { ok: true };
}

/* ---------- Kufizim kërkesash (në memorie) ---------- */
const hits = new Map<string, number[]>();
export function rateLimited(key: string, max: number, windowMs: number) {
  const now = Date.now();
  const arr = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  if (arr.length >= max) return true;
  arr.push(now);
  hits.set(key, arr);
  if (hits.size > 5000) for (const [k, v] of hits) if (!v.some((t) => now - t < 3600e3)) hits.delete(k);
  return false;
}

export function clientIp(headers: Headers) {
  return (headers.get("x-forwarded-for")?.split(",")[0] ?? headers.get("x-real-ip") ?? "local").trim();
}
