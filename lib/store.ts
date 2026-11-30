import "server-only";
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { poll as pollContent } from "@/content/site";

export const DATA_DIR = path.join(process.cwd(), "data");
export const UPLOAD_DIR = path.join(process.cwd(), "uploads");
for (const d of [DATA_DIR, UPLOAD_DIR]) fs.mkdirSync(d, { recursive: true });

export const FORMS = {
  problem: { file: "problemet.jsonl", label: "Problemet nga terreni", fields: ["kategoria", "fshati", "pershkrimi", "emri", "telefoni"], required: ["kategoria", "fshati", "pershkrimi", "telefoni"] },
  volunteer: { file: "vullnetaret.jsonl", label: "Vullnetarët", fields: ["emri", "telefoni", "fshati", "ndihma"], required: ["emri", "telefoni", "fshati"] },
  contact: { file: "mesazhet.jsonl", label: "Mesazhet", fields: ["emri", "email", "telefoni", "profesioni", "qyteti", "fshati", "mesazhi"], required: ["emri", "email", "mesazhi"] },
} as const;
export type FormType = keyof typeof FORMS;
export type Entry = Record<string, string> & { id: string; date: string };

export async function appendEntry(type: FormType, entry: Entry) {
  await fs.promises.appendFile(path.join(DATA_DIR, FORMS[type].file), JSON.stringify(entry) + "\n");
}

export function readEntries(type: FormType): Entry[] {
  const p = path.join(DATA_DIR, FORMS[type].file);
  if (!fs.existsSync(p)) return [];
  return fs.readFileSync(p, "utf8").split("\n").filter(Boolean).flatMap((l) => {
    try { return [JSON.parse(l) as Entry]; } catch { return []; }
  });
}

/* ---------- Sondazhi ---------- */
type PollState = { voters: Record<string, number>; ipCount: Record<string, number> };
const POLL_FILE = path.join(DATA_DIR, "sondazhi.json");
const g = globalThis as unknown as { __kmPoll?: PollState };
function state(): PollState {
  if (!g.__kmPoll) {
    try { g.__kmPoll = JSON.parse(fs.readFileSync(POLL_FILE, "utf8")); } catch { g.__kmPoll = { voters: {}, ipCount: {} }; }
  }
  return g.__kmPoll!;
}
function savePoll() {
  const tmp = POLL_FILE + ".tmp";
  fs.writeFileSync(tmp, JSON.stringify(state()));
  fs.renameSync(tmp, POLL_FILE);
}
export function pollResult(voter?: string) {
  const n = pollContent.options.length;
  const counts = Array(n).fill(0) as number[];
  for (const v of Object.values(state().voters)) if (v < n) counts[v]++;
  const mine = voter !== undefined && state().voters[voter] !== undefined ? state().voters[voter] : null;
  return { counts, total: counts.reduce((a, b) => a + b, 0), mine };
}
export function castVote(voter: string, ip: string, option: number): { ok: boolean; error?: string } {
  const s = state();
  if (s.voters[voter] !== undefined) return { ok: true };
  const h = crypto.createHash("sha256").update("km:" + ip).digest("hex").slice(0, 16);
  if ((s.ipCount[h] ?? 0) >= 5) return { ok: false, error: "Nga ky rrjet është votuar tashmë." };
  s.voters[voter] = option;
  s.ipCount[h] = (s.ipCount[h] ?? 0) + 1;
  savePoll();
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
