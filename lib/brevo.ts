import "server-only";
import type { Entry, FormType } from "@/lib/store";
import { readContent } from "@/lib/content-store";
import { contactAdmin, contactReply, problemAdmin, securityAdmin, type Mail } from "@/lib/email-templates";

/*
 * Integrimi me Brevo (ish-Sendinblue), përmes API-së REST, pa paketa shtesë.
 * Emailet dërgohen për "Zëri i qytetarëve" (problem), "Siguria publike" (security) dhe "Kontakti" (contact).
 * Pamja e emaileve është te lib/email-templates.ts.
 *  - BREVO_API_KEY       çelësi API (Brevo → SMTP & API → API Keys)
 *  - BREVO_SENDER_EMAIL  dërguesi, duhet të jetë i verifikuar në Brevo (Senders & IP)
 *  - Njoftimet për çdo formular të ri shkojnë te Email-i i Kontaktit (paneli → Kontakti).
 *  - BREVO_NOTIFY_EMAIL  (rezervë) përdoret vetëm kur Email-i te paneli është bosh; mund të jenë disa, me presje
 *  - BREVO_LIST_ID       (opsionale) lista ku shtohen ata që pranojnë njoftime
 *  - BREVO_AUTOREPLY     (opsionale) "true" që dërguesi i Kontaktit të marrë email konfirmimi
 * Pa BREVO_API_KEY gjithçka anashkalohet dhe faqja punon si më parë.
 */

const API = "https://api.brevo.com/v3";
const env = (k: string) => process.env[k]?.trim() || "";

export const brevoEnabled = () => Boolean(env("BREVO_API_KEY"));

async function call(path: string, body: unknown) {
  const res = await fetch(API + path, {
    method: "POST",
    headers: { "api-key": env("BREVO_API_KEY"), "content-type": "application/json", accept: "application/json" },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) throw new Error(`Brevo ${path} ${res.status}: ${await res.text().catch(() => "")}`);
}

const site = () => env("NEXT_PUBLIC_SITE_URL").replace(/\/+$/, "");
const sender = () => ({ email: env("BREVO_SENDER_EMAIL"), name: env("BREVO_SENDER_NAME") || "Kosovare Murseli" });

/** Skedar i bashkëngjitur në email (p.sh. foto e qytetarit kur s'ka Supabase): content = base64 */
export type Attachment = { name: string; content: string };

async function send(to: { email: string; name?: string }[], mail: Mail, tags: string[], replyTo?: { email: string; name?: string }, attachment?: Attachment) {
  await call("/smtp/email", {
    sender: sender(), to, ...(replyTo ? { replyTo } : {}), ...(attachment ? { attachment: [attachment] } : {}),
    subject: mail.subject, htmlContent: mail.html, textContent: mail.text, tags,
  });
}

// Email-i i Kontaktit ka gjithnjë vlerë fillestare (content/site.ts), ndaj mjafton çelësi dhe dërguesi
export const brevoCanNotify = () => brevoEnabled() && Boolean(env("BREVO_SENDER_EMAIL"));

const splitEmails = (v = "") => v.split(",").map((e) => e.trim()).filter((e) => /^[^s@]+@[^s@]+.[^s@]+$/.test(e));
/** Ku vijnë njoftimet: Email-i i Kontaktit nga paneli; nëse është bosh, BREVO_NOTIFY_EMAIL. */
export async function notifyRecipients() {
  const contact = await readContent("contact").catch(() => null);
  const fromPanel = splitEmails(contact?.email);
  return fromPanel.length ? fromPanel : splitEmails(env("BREVO_NOTIFY_EMAIL"));
}

async function notifyTeam(type: FormType, entry: Entry, ref: string, attachment?: Attachment, saved = true) {
  const to = await notifyRecipients();
  if (!to.length || !env("BREVO_SENDER_EMAIL")) return;
  const o = { saved, photoAttached: Boolean(attachment) };
  const mail = type === "problem" ? problemAdmin(entry, ref, site(), entry.date, o) : type === "security" ? securityAdmin(entry, ref, site(), entry.date, o) : contactAdmin(entry, ref, site(), entry.date, o);
  const replyTo = entry.email ? { email: entry.email, name: entry.emri || undefined } : undefined;
  await send(to.map((email) => ({ email })), mail, ["formular", type], replyTo, attachment);
}

async function confirmToSender(type: FormType, entry: Entry, ref: string) {
  // "Zëri i qytetarëve" nuk merr email (vetëm telefon), kështu që konfirmimi shkon vetëm te Kontakti.
  if (type !== "contact" || env("BREVO_AUTOREPLY") !== "true" || !entry.email || !env("BREVO_SENDER_EMAIL")) return;
  const contact = await readContent("contact").catch(() => ({}));
  await send([{ email: entry.email, name: entry.emri || undefined }], contactReply(entry, ref, site(), contact), ["konfirmim", type]);
}

async function syncContact(entry: Entry) {
  const listId = Number(env("BREVO_LIST_ID"));
  if (!entry.email || !listId || entry.njoftime !== "po") return;
  const [first, ...rest] = (entry.emri || "").split(/\s+/);
  await call("/contacts", {
    email: entry.email,
    updateEnabled: true,
    listIds: [listId],
    attributes: {
      ...(first ? { FIRSTNAME: first } : {}),
      ...(rest.length ? { LASTNAME: rest.join(" ") } : {}),
    },
  });
}

/** Thirret pasi formulari pranohet. Zakonisht nuk hedh gabime (dështimi i Brevo nuk prish dërgimin).
    strict: true = kur s'ka Supabase, emaili te ekipi është e vetmja kopje, ndaj gabimi i tij hidhet. */
export async function brevoAfterSubmit(type: FormType, entry: Entry, ref: string, opts: { strict?: boolean; attachment?: Attachment } = {}) {
  if (!brevoEnabled() || (type !== "problem" && type !== "contact" && type !== "security")) return;
  const saved = !opts.strict; // strict = pa Supabase, pra formulari nuk ruhet te paneli
  const [team, ...rest] = await Promise.allSettled([notifyTeam(type, entry, ref, opts.attachment, saved), confirmToSender(type, entry, ref), syncContact(entry)]);
  for (const r of [team, ...rest]) if (r.status === "rejected") console.error("[brevo]", r.reason);
  if (opts.strict && team.status === "rejected") throw team.reason;
}
