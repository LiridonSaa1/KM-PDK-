import "server-only";
import crypto from "node:crypto";
import { beforeAfter as defaultCases, contact as defaultContact, gallery as defaultGallery, news as defaultNews } from "@/content/site";
import { knowledge as defaultKnowledge, type KnowledgeItem } from "@/content/knowledge";
import { db, MEDIA_BUCKET, supabaseConfigured } from "@/lib/supabase";

/* =====================================================================
   PËRMBAJTJA QË NDRYSHOHET NGA PANELI ADMIN – NË SUPABASE
   Tabela "content" (key → value jsonb). Derisa admini të ruajë diçka, faqja
   përdor vlerat fillestare nga content/site.ts dhe content/knowledge.ts.
   Fotot publike (galeria, lajmet, para/pas) ruhen te bucket-i publik "media".
   ===================================================================== */

export type ContactInfo = typeof defaultContact;
export type GalleryItem = { id: string; src: string; cap: string };
export type NewsItem = { id: string; cat: string; t: string; d: string; date: string; img: string; link: string; sample?: boolean };
export type CaseItem = { id: string; t: string; reported: string; solved: string; before: string; after: string; sample?: boolean };
export type KbItem = KnowledgeItem & { id: string };

const id = () => crypto.randomBytes(6).toString("hex");
const withIds = <T extends object>(list: T[]) => list.map((x, i) => ({ id: `d${i}`, ...x })); // id të qëndrueshme për vlerat fillestare

const DEFAULTS = {
  contact: (): ContactInfo => ({ ...defaultContact }),
  gallery: (): GalleryItem[] => withIds(defaultGallery),
  news: (): NewsItem[] => withIds(defaultNews),
  cases: (): CaseItem[] => defaultCases.map((c, i) => ({ id: `d${i}`, t: c.t, reported: c.reported ?? "", solved: c.solved ?? "", before: c.before, after: c.after, sample: c.sample })),
  knowledge: (): KbItem[] => withIds(defaultKnowledge),
};
type Store = { [K in keyof typeof DEFAULTS]: ReturnType<(typeof DEFAULTS)[K]> };
export type ContentKey = keyof Store;

export async function readContent<K extends ContentKey>(key: K): Promise<Store[K]> {
  if (supabaseConfigured()) {
    const { data, error } = await db().from("content").select("value").eq("key", key).maybeSingle();
    if (error) console.error(`content ${key}:`, error.message);
    else if (data) return data.value as Store[K];
  }
  return DEFAULTS[key]() as Store[K];
}

export async function writeContent<K extends ContentKey>(key: K, value: Store[K]) {
  const { error } = await db().from("content").upsert({ key, value, updated_at: new Date().toISOString() });
  if (error) throw new Error(`content ${key}: ${error.message}`);
}

export const newId = id;

/* ---------- Fotot publike (bucket "media") ---------- */
const MAX_IMAGE = 10 * 1024 * 1024;
const EXT: Record<string, string> = { "image/jpeg": ".jpg", "image/png": ".png", "image/webp": ".webp", "image/avif": ".avif" };

/** Ngarkon foton dhe kthen URL-në publike, ose null kur s'ka foto. Hedh gabim për skedarë të pavlefshëm. */
export async function saveImage(file: FormDataEntryValue | null): Promise<string | null> {
  if (!(file instanceof File) || file.size === 0) return null;
  const ext = EXT[file.type];
  if (!ext) throw new Error("Lejohen vetëm foto JPG, PNG, WEBP ose AVIF.");
  if (file.size > MAX_IMAGE) throw new Error("Foto është shumë e madhe (maksimumi 10 MB).");
  const name = `${Date.now()}-${crypto.randomBytes(6).toString("hex")}${ext}`;
  const bucket = db().storage.from(MEDIA_BUCKET);
  const { error } = await bucket.upload(name, Buffer.from(await file.arrayBuffer()), { contentType: file.type, cacheControl: "31536000", upsert: false });
  if (error) throw new Error(`Foto nuk u ngarkua: ${error.message}`);
  return bucket.getPublicUrl(name).data.publicUrl;
}

/** Fshin një foto të ngarkuar nga admini (vetëm nga bucket-i "media" i këtij projekti). */
export async function deleteImage(url: string | undefined) {
  const base = process.env.SUPABASE_URL;
  if (!url || !base || !url.startsWith(`${base}/storage/v1/object/public/${MEDIA_BUCKET}/`)) return;
  const name = url.slice(`${base}/storage/v1/object/public/${MEDIA_BUCKET}/`.length);
  if (!/^[\w-]+\.(jpg|png|webp|avif)$/.test(name)) return;
  await db().storage.from(MEDIA_BUCKET).remove([name]);
}
