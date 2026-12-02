"use server";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { isAdminAuthorization } from "@/lib/basic-auth";
import { deleteImage, newId, readContent, saveImage, writeContent } from "@/lib/content-store";
import { setSubmissionStatus, type ReportStatusValue } from "@/lib/store";
import { norm } from "@/lib/answers";
import { isSectionKey, sanitize } from "./schemas";

/* =====================================================================
   VEPRIMET E PANELIT ADMIN
   Server Actions mund të thirren me POST edhe jashtë /admin, ndaj çdo veprim
   kontrollon vetë fjalëkalimin e adminit (jo vetëm proxy.ts).
   ===================================================================== */

async function requireAdmin() {
  const h = await headers();
  if (!isAdminAuthorization(h.get("authorization"))) throw new Error("Nuk keni leje.");
}

const str = (fd: FormData, k: string, max = 2000) => String(fd.get(k) ?? "").trim().slice(0, max);

/** Ekzekuton ndryshimin, rifreskon faqen publike dhe kthehet te faqja e adminit me mesazh. */
async function run(back: string, okMsg: string, fn: () => Promise<void>) {
  await requireAdmin();
  let msg = `ok=${encodeURIComponent(okMsg)}`;
  try {
    await fn();
    revalidatePath("/");
  } catch (e) {
    msg = `err=${encodeURIComponent(e instanceof Error ? e.message : "Ndodhi një gabim.")}`;
  }
  redirect(`${back}?${msg}`);
}

/** Lëviz një element lart/poshtë në listë */
function move<T extends { id: string }>(list: T[], id: string, dir: string) {
  const i = list.findIndex((x) => x.id === id);
  const j = dir === "up" ? i - 1 : i + 1;
  if (i < 0 || j < 0 || j >= list.length) return list;
  const copy = [...list];
  [copy[i], copy[j]] = [copy[j], copy[i]];
  return copy;
}

/* ---------- Zëri i qytetarëve: statusi i raporteve ---------- */
const STATUSES: ReportStatusValue[] = ["i ri", "në shqyrtim", "zgjidhur", "refuzuar"];

export async function setReportStatus(fd: FormData) {
  await run("/admin/raportet", "Statusi u ruajt.", async () => {
    const id = str(fd, "id", 64);
    const status = str(fd, "status", 20) as ReportStatusValue;
    if (!/^[0-9a-f-]{36}$/.test(id) || !STATUSES.includes(status)) throw new Error("Status i pavlefshëm.");
    await setSubmissionStatus(id, status, str(fd, "note", 1000));
  });
}

/* ---------- Zëri i qytetarëve: Problemi → Zgjidhja (para/pas) ---------- */
export async function saveCase(fd: FormData) {
  await run("/admin/raportet", "Rasti u ruajt.", async () => {
    const id = str(fd, "id", 64);
    const list = (await readContent("cases")).filter((c) => !c.sample);
    const old = list.find((c) => c.id === id);
    const before = (await saveImage(fd.get("before"))) ?? old?.before ?? "";
    const after = (await saveImage(fd.get("after"))) ?? old?.after ?? "";
    if (old && before !== old.before) await deleteImage(old.before);
    if (old && after !== old.after) await deleteImage(old.after);
    const item = { id: old?.id ?? newId(), t: str(fd, "t", 200), reported: str(fd, "reported", 10), solved: str(fd, "solved", 10), before, after };
    if (!item.t) throw new Error("Shkruani titullin e rastit.");
    if (!item.before || !item.after) throw new Error("Rasti ka nevojë për foto para dhe pas.");
    await writeContent("cases", old ? list.map((c) => (c.id === id ? item : c)) : [item, ...list]);
  });
}

export async function deleteCase(fd: FormData) {
  await run("/admin/raportet", "Rasti u fshi.", async () => {
    const id = str(fd, "id", 64);
    const list = (await readContent("cases"));
    const old = list.find((c) => c.id === id);
    await deleteImage(old?.before);
    await deleteImage(old?.after);
    await writeContent("cases", list.filter((c) => c.id !== id));
  });
}

/* ---------- Në terren: galeria ---------- */
export async function addPhoto(fd: FormData) {
  await run("/admin/terreni", "Foto u shtua.", async () => {
    const src = await saveImage(fd.get("photo"));
    if (!src) throw new Error("Zgjidhni një foto.");
    const list = (await readContent("gallery")).filter((g) => g.src); // vendet bosh fillestare largohen kur shtohet foto e parë
    await writeContent("gallery", [{ id: newId(), src, cap: str(fd, "cap", 120) }, ...list]);
  });
}

export async function updatePhoto(fd: FormData) {
  await run("/admin/terreni", "Përshkrimi u ruajt.", async () => {
    const id = str(fd, "id", 64);
    await writeContent("gallery", (await readContent("gallery")).map((g) => (g.id === id ? { ...g, cap: str(fd, "cap", 120) } : g)));
  });
}

export async function movePhoto(fd: FormData) {
  await run("/admin/terreni", "Renditja u ndryshua.", async () => {
    await writeContent("gallery", move((await readContent("gallery")), str(fd, "id", 64), str(fd, "dir", 4)));
  });
}

export async function deletePhoto(fd: FormData) {
  await run("/admin/terreni", "Foto u fshi.", async () => {
    const id = str(fd, "id", 64);
    const list = (await readContent("gallery"));
    await deleteImage(list.find((g) => g.id === id)?.src);
    await writeContent("gallery", list.filter((g) => g.id !== id));
  });
}

/* ---------- Lajmet ---------- */
export async function saveNews(fd: FormData) {
  await run("/admin/lajmet", "Lajmi u ruajt.", async () => {
    const id = str(fd, "id", 64);
    const list = (await readContent("news")).filter((n) => !n.sample || n.id === id);
    const old = list.find((n) => n.id === id);
    let img = (await saveImage(fd.get("img"))) ?? old?.img ?? "";
    if (fd.get("removeImg") === "on") img = "";
    if (old?.img && img !== old.img) await deleteImage(old.img);
    const item = { id: old?.id ?? newId(), cat: str(fd, "cat", 40), t: str(fd, "t", 200), d: str(fd, "d", 600), date: str(fd, "date", 20), link: str(fd, "link", 400) || "#", img };
    if (!item.t) throw new Error("Shkruani titullin e lajmit.");
    if (item.link !== "#" && !/^https?:\/\//.test(item.link)) throw new Error("Lidhja duhet të fillojë me https://");
    await writeContent("news", old ? list.map((n) => (n.id === id ? item : n)) : [item, ...list]);
  });
}

export async function moveNews(fd: FormData) {
  await run("/admin/lajmet", "Renditja u ndryshua.", async () => {
    await writeContent("news", move((await readContent("news")), str(fd, "id", 64), str(fd, "dir", 4)));
  });
}

export async function deleteNews(fd: FormData) {
  await run("/admin/lajmet", "Lajmi u fshi.", async () => {
    const id = str(fd, "id", 64);
    const list = (await readContent("news"));
    await deleteImage(list.find((n) => n.id === id)?.img);
    await writeContent("news", list.filter((n) => n.id !== id));
  });
}

/* ---------- Pyet: baza e njohurive ---------- */
export async function saveKnowledge(fd: FormData) {
  await run("/admin/pyet", "Informacioni u ruajt.", async () => {
    const id = str(fd, "id", 64);
    const list = (await readContent("knowledge"));
    const keys = str(fd, "keys", 600).split(",").map((k) => norm(k).trim()).filter((k) => k.length >= 2);
    const item = {
      id: id || newId(),
      topic: str(fd, "topic", 120),
      text: str(fd, "text", 1500),
      source: str(fd, "source", 200),
      date: str(fd, "date", 10),
      status: (str(fd, "status", 20) === "verifikuar" ? "verifikuar" : "media") as "verifikuar" | "media",
      publish: fd.get("publish") === "on",
      keys,
    };
    if (!item.topic || !item.text || !item.source) throw new Error("Plotësoni temën, tekstin dhe burimin.");
    if (item.publish && !keys.length) throw new Error("Shtoni të paktën një fjalë kyçe që asistenti ta gjejë.");
    await writeContent("knowledge", list.some((k) => k.id === id) ? list.map((k) => (k.id === id ? item : k)) : [item, ...list]);
  });
}

export async function deleteKnowledge(fd: FormData) {
  await run("/admin/pyet", "Informacioni u fshi.", async () => {
    const id = str(fd, "id", 64);
    await writeContent("knowledge", (await readContent("knowledge")).filter((k) => k.id !== id));
  });
}

/* ---------- Kontakti ---------- */
export async function saveContact(fd: FormData) {
  await run("/admin/kontakti", "Kontakti u ruajt.", async () => {
    const digits = (v: string) => v.replace(/\D/g, "");
    const url = (k: string) => {
      const v = str(fd, k, 300);
      if (v && !/^https:\/\//.test(v)) throw new Error(`Lidhja e ${k} duhet të fillojë me https://`);
      return v;
    };
    const email = str(fd, "email", 120);
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error("Email-i nuk është i saktë.");
    await writeContent("contact", {
      ...(await readContent("contact")),
      phone: str(fd, "phone", 40),
      whatsapp: digits(str(fd, "whatsapp", 40)),
      viber: digits(str(fd, "viber", 40)),
      email,
      address: str(fd, "address", 200),
      hours: str(fd, "hours", 120),
      facebook: url("facebook"),
      instagram: url("instagram"),
      tiktok: url("tiktok"),
    });
  });
}

/* ---------- Seksionet me tekst: Për mua, Vlerat, Profili, Programi ---------- */
export type SaveResult = { ok: boolean; msg: string };

/** Ruhet nga redaktori në shfletues pa rifreskuar faqen; skema e pastron vlerën. */
export async function saveSection(key: string, json: string): Promise<SaveResult> {
  await requireAdmin();
  if (!isSectionKey(key)) return { ok: false, msg: "Seksion i panjohur." };
  try {
    const value = sanitize(key, JSON.parse(json));
    await writeContent(key, value as never);
    revalidatePath("/");
    return { ok: true, msg: "U ruajt. Ndryshimet duken menjëherë në faqe." };
  } catch (e) {
    return { ok: false, msg: e instanceof SyntaxError ? "Të dhëna të pavlefshme." : e instanceof Error ? e.message : "Ndodhi një gabim." };
  }
}
