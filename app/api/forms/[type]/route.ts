import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { FORMS, UPLOAD_DIR, appendEntry, clientIp, rateLimited, type Entry, type FormType } from "@/lib/store";

export const runtime = "nodejs";

const MAX_PHOTO = 10 * 1024 * 1024;
const EXT: Record<string, string> = { "image/jpeg": ".jpg", "image/png": ".png", "image/webp": ".webp", "image/heic": ".heic", "image/heif": ".heif" };
const err = (error: string, status = 400) => NextResponse.json({ error }, { status });

export async function POST(req: Request, ctx: { params: Promise<{ type: string }> }) {
  const { type } = await ctx.params;
  if (!(type in FORMS)) return err("Formular i panjohur.", 404);
  const cfg = FORMS[type as FormType];

  if (rateLimited(clientIp(req.headers) + type, 8, 15 * 60e3))
    return err("Keni dërguar shumë kërkesa. Provoni përsëri pas pak minutash.", 429);

  let fd: FormData;
  try { fd = await req.formData(); } catch { return err("Të dhëna të pavlefshme."); }
  if (fd.get("website")) return NextResponse.json({ ok: true }); // honeypot për botët

  const entry: Entry = { id: crypto.randomUUID(), date: new Date().toISOString() };
  for (const f of cfg.fields) {
    const all = fd.getAll(f).filter((v): v is string => typeof v === "string");
    entry[f] = all.join(", ").trim().slice(0, f === "pershkrimi" || f === "mesazhi" ? 4000 : 200);
  }
  if (cfg.required.some((f) => !entry[f])) return err("Ju lutem plotësoni fushat e detyrueshme.");
  if (entry.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(entry.email)) return err("Email-i nuk është i saktë.");

  const photo = fd.get("foto");
  if (photo instanceof File && photo.size > 0) {
    if (!photo.type.startsWith("image/")) return err("Lejohen vetëm foto.");
    if (photo.size > MAX_PHOTO) return err("Foto është shumë e madhe (maksimumi 10 MB).");
    const name = `${Date.now()}-${crypto.randomBytes(6).toString("hex")}${EXT[photo.type] ?? ".img"}`;
    await fs.promises.writeFile(path.join(UPLOAD_DIR, name), Buffer.from(await photo.arrayBuffer()));
    entry.foto = name;
  }

  try {
    await appendEntry(type as FormType, entry);
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error(e);
    return err("Gabim në server. Provoni përsëri.", 500);
  }
}
