// =====================================================================
// Kalon të dhënat e vjetra nga dosja data/ (dhe uploads/) në Supabase.
// Ekzekutohet një herë, pasi të keni ekzekutuar supabase/schema.sql:
//
//     node --env-file=.env.local scripts/import-to-supabase.mjs
//
// Mund të ekzekutohet përsëri pa krijuar dyfishime (përdor të njëjtat id).
// Skedarët lokalë nuk fshihen.
// =====================================================================
import fs from "node:fs";
import path from "node:path";
import { createClient } from "@supabase/supabase-js";

const { SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY } = process.env;
if (!SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY) {
  console.error("Mungon SUPABASE_URL ose SUPABASE_SERVICE_ROLE_KEY te .env.local");
  process.exit(1);
}
const sb = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, { auth: { persistSession: false } });
const root = process.cwd();
const DATA = path.join(root, "data");
const readJsonl = (f) => (fs.existsSync(f) ? fs.readFileSync(f, "utf8").split("\n").filter(Boolean).map((l) => JSON.parse(l)) : []);
const MIME = { ".jpg": "image/jpeg", ".png": "image/png", ".webp": "image/webp", ".avif": "image/avif", ".heic": "image/heic", ".heif": "image/heif" };

async function upload(bucket, dir, name) {
  const p = path.join(dir, name);
  if (!fs.existsSync(p)) return false;
  const { error } = await sb.storage.from(bucket).upload(name, fs.readFileSync(p), { contentType: MIME[path.extname(name)] ?? "application/octet-stream", upsert: true });
  if (error) throw new Error(`${bucket}/${name}: ${error.message}`);
  return true;
}

// 1) Formularët
const statusFile = path.join(DATA, "content", "reportStatus.json");
const statuses = fs.existsSync(statusFile) ? JSON.parse(fs.readFileSync(statusFile, "utf8")) : {};
const FORMS = { problem: "problemet.jsonl", contact: "mesazhet.jsonl", volunteer: "vullnetaret.jsonl" };
const META = new Set(["id", "date", "foto"]);
let forms = 0;
for (const [type, file] of Object.entries(FORMS)) {
  for (const e of readJsonl(path.join(DATA, file))) {
    if (e.foto) await upload("uploads", path.join(root, "uploads"), e.foto);
    const data = Object.fromEntries(Object.entries(e).filter(([k]) => !META.has(k)));
    const st = statuses[e.id];
    const row = { id: e.id, type, data, photo: e.foto || null, created_at: e.date, ...(st ? { status: st.status, note: st.note ?? "", updated_at: st.updated || e.date } : {}) };
    const { error } = await sb.from("submissions").upsert(row);
    if (error) throw new Error(`submissions ${e.id}: ${error.message}`);
    forms++;
  }
}
console.log(`Formularë: ${forms}`);

// 2) Përmbajtja e adminit (galeria, lajmet, rastet, baza e njohurive, kontakti) + fotot e saj
const mediaDir = path.join(DATA, "media");
const publicUrl = (name) => sb.storage.from("media").getPublicUrl(name).data.publicUrl;
const fixUrls = async (v) => {
  if (typeof v === "string") {
    const m = v.match(/^\/media\/([\w-]+\.(?:jpg|png|webp|avif))$/);
    if (m && (await upload("media", mediaDir, m[1]))) return publicUrl(m[1]);
    return v;
  }
  if (Array.isArray(v)) return Promise.all(v.map(fixUrls));
  if (v && typeof v === "object") return Object.fromEntries(await Promise.all(Object.entries(v).map(async ([k, x]) => [k, await fixUrls(x)])));
  return v;
};
let keys = 0;
for (const key of ["gallery", "news", "cases", "knowledge", "contact"]) {
  const f = path.join(DATA, "content", `${key}.json`);
  if (!fs.existsSync(f)) continue;
  const value = await fixUrls(JSON.parse(fs.readFileSync(f, "utf8")));
  const { error } = await sb.from("content").upsert({ key, value, updated_at: new Date().toISOString() });
  if (error) throw new Error(`content ${key}: ${error.message}`);
  keys++;
}
console.log(`Përmbajtje nga admini: ${keys}`);

// 3) Votat e sondazhit
const pollFile = path.join(DATA, "sondazhi.json");
if (fs.existsSync(pollFile)) {
  const { voters = {} } = JSON.parse(fs.readFileSync(pollFile, "utf8"));
  const rows = Object.entries(voters).map(([voter, option]) => ({ voter, option, ip_hash: "importuar" }));
  if (rows.length) {
    const { error } = await sb.from("poll_votes").upsert(rows);
    if (error) throw new Error(`poll_votes: ${error.message}`);
  }
  console.log(`Vota: ${rows.length}`);
}
console.log("Gati. Skedarët lokalë te data/ nuk u prekën.");
