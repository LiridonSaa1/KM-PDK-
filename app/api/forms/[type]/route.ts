import { NextResponse, after } from "next/server";
import { randomUUID } from "node:crypto";
import { brevoAfterSubmit, brevoCanNotify } from "@/lib/brevo";
import { FORMS, PHOTO_TYPES, appendEntry, clientIp, rateLimited, uploadCitizenPhoto, type Entry, type FormType } from "@/lib/store";
import { supabaseConfigured } from "@/lib/supabase";

export const runtime = "nodejs";

const MAX_PHOTO = 10 * 1024 * 1024;
const err = (error: string, status = 400) => NextResponse.json({ error }, { status });

export async function POST(req: Request, ctx: { params: Promise<{ type: string }> }) {
  const { type } = await ctx.params;
  if (!(type in FORMS)) return err("Formular i panjohur.", 404);
  const cfg = FORMS[type as FormType];
  // Pa Supabase: Kontakti dhe "Raporto" dërgohen vetëm me email (Brevo); vullnetarët kanë nevojë për Supabase
  const useDb = supabaseConfigured();
  const emailOnly = !useDb && (type === "contact" || type === "problem" || type === "security") && brevoCanNotify();
  if (!useDb && !emailOnly) return err("Formulari nuk është aktiv ende. Na shkruani në WhatsApp ose email.", 503);

  if (rateLimited(clientIp(req.headers) + type, 8, 15 * 60e3))
    return err("Keni dërguar shumë kërkesa. Provoni përsëri pas pak minutash.", 429);

  let fd: FormData;
  try { fd = await req.formData(); } catch { return err("Të dhëna të pavlefshme."); }
  if (fd.get("website")) return NextResponse.json({ ok: true }); // honeypot për botët

  const data: Record<string, string> = {};
  for (const f of cfg.fields) {
    const all = fd.getAll(f).filter((v): v is string => typeof v === "string");
    data[f] = all.join(", ").trim().slice(0, f === "pershkrimi" || f === "mesazhi" || f === "kerkesa" ? 4000 : 200);
  }
  if (cfg.required.some((f) => !data[f])) return err("Ju lutem plotësoni fushat e detyrueshme.");
  if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) return err("Email-i nuk është i saktë.");

  const photo = fd.get("foto");
  const hasPhoto = photo instanceof File && photo.size > 0;
  if (hasPhoto) {
    if (!PHOTO_TYPES[photo.type]) return err("Lejohen vetëm foto JPG, PNG, WEBP ose HEIC.");
    if (photo.size > MAX_PHOTO) return err("Foto është shumë e madhe (maksimumi 10 MB).");
  }

  if (emailOnly) {
    try {
      const id = randomUUID();
      const ref = id.slice(0, 6).toUpperCase();
      const attachment = hasPhoto ? { name: photo.name || "foto.jpg", content: Buffer.from(await photo.arrayBuffer()).toString("base64") } : undefined;
      // Emaili është e vetmja kopje, ndaj pritet dhe gabimi i tij i tregohet qytetarit
      await brevoAfterSubmit(type as FormType, { ...data, id, date: new Date().toISOString() }, ref, { strict: true, attachment });
      return NextResponse.json({ ok: true, ref });
    } catch (e) {
      console.error(e);
      return err("Mesazhi nuk u dërgua. Provoni përsëri ose na shkruani në WhatsApp.", 502);
    }
  }

  try {
    const foto = hasPhoto ? await uploadCitizenPhoto(photo) : "";
    const id = await appendEntry(type as FormType, data, foto || null);
    const entry: Entry = { ...data, id, date: new Date().toISOString(), foto };
    // Numër i shkurtër që qytetari e sheh pas dërgimit (fillimi i id-së në panelin e adminit)
    const ref = id.slice(0, 6).toUpperCase();
    after(() => brevoAfterSubmit(type as FormType, entry, ref)); // emailet dërgohen pas përgjigjes
    return NextResponse.json({ ok: true, ref });
  } catch (e) {
    console.error(e);
    return err("Gabim në server. Provoni përsëri.", 500);
  }
}
