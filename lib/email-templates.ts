/*
 * Emailet që dërgohen kur plotësohen formularët "Zëri i qytetarëve", "Siguria publike" dhe "Kontakti".
 * HTML me tabela dhe stile inline, që shfaqet njësoj në Gmail, Outlook dhe telefon.
 * Pa varësi: brevo.ts i jep të dhënat, këtu vetëm ndërtohet pamja.
 */

export type Mail = { subject: string; html: string; text: string };
export type MailContact = { phone?: string; whatsapp?: string; email?: string; facebook?: string; instagram?: string; tiktok?: string };
type Data = Record<string, string | undefined>;

const C = {
  navy: "#0a2238", brand: "#2e96d2", brand800: "#155a84", sky: "#87ceeb", sky50: "#f2f9fd",
  ink: "#0b1b2b", mute: "#5a6b7d", line: "#dbe7f0", paper: "#f6f9fc", wa: "#1fa855",
};
const FONT = "'Montserrat','Segoe UI',Arial,Helvetica,sans-serif";
const BODY = "'Inter','Segoe UI',Arial,Helvetica,sans-serif";

export const esc = (s = "") => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
const nl = (s = "") => esc(s).replace(/\r?\n/g, "<br>");

/** Numër kosovar në formatin e WhatsApp-it: "045 123 456" → "38345123456". */
export function waNumber(phone = "") {
  let d = phone.replace(/\D/g, "");
  if (d.startsWith("00")) d = d.slice(2);
  else if (d.startsWith("0")) d = "383" + d.slice(1);
  return d.length >= 8 ? d : "";
}
/** Versioni tekst i emailit: hedh rreshtat bosh të fushave që mungojnë, mban ndarjet. */
const plain = (lines: (string | false | null | undefined)[]) =>
  lines.filter((l): l is string => typeof l === "string" && l !== "").join("\n").replace(/\n{3,}/g, "\n\n").trim();
const BR = "\n"; // rresht bosh i qëllimshëm
const telHref = (phone = "") => "tel:" + phone.replace(/[^\d+]/g, "");

function when(iso?: string) {
  const d = iso ? new Date(iso) : new Date();
  try {
    return new Intl.DateTimeFormat("sq-AL", { timeZone: "Europe/Belgrade", day: "numeric", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).format(d);
  } catch { return d.toISOString().slice(0, 16).replace("T", " "); }
}

/* ---------- Pjesët e përbashkëta ---------- */

function button(href: string, label: string, kind: "primary" | "wa" | "ghost" = "primary") {
  const bg = kind === "primary" ? C.brand800 : kind === "wa" ? C.wa : "#ffffff";
  const fg = kind === "ghost" ? C.brand800 : "#ffffff";
  const border = kind === "ghost" ? C.line : bg;
  return `<a href="${esc(href)}" style="display:inline-block;background:${bg};color:${fg};border:1px solid ${border};border-radius:999px;padding:12px 22px;margin:0 8px 10px 0;font:700 14px ${FONT};text-decoration:none;white-space:nowrap">${label}</a>`;
}
// Butonat kalojnë në rresht të ri në ekrane të ngushta (telefon)
const buttons = (list: string[]) => `<div style="margin:16px 0 0;font-size:0;line-height:0">${list.join("")}</div>`;

function label(t: string) {
  return `<div style="font:700 11px ${FONT};letter-spacing:.16em;text-transform:uppercase;color:${C.mute};margin:0 0 8px">${t}</div>`;
}
function section(title: string, inner: string) {
  return `<tr><td style="padding:0 32px 24px">${label(title)}${inner}</td></tr>`;
}
function quote(text: string) {
  return `<div style="background:${C.sky50};border-left:4px solid ${C.brand};border-radius:0 12px 12px 0;padding:16px 18px;font:400 15px/1.6 ${BODY};color:${C.ink}">${nl(text)}</div>`;
}
function rows(list: [string, string | undefined][]) {
  const r = list.filter(([, v]) => v).map(([k, v], i) =>
    `<tr><td style="padding:10px 0;${i ? `border-top:1px solid ${C.line};` : ""}font:400 13px ${BODY};color:${C.mute};width:120px;vertical-align:top">${k}</td><td style="padding:10px 0;${i ? `border-top:1px solid ${C.line};` : ""}font:600 14px ${BODY};color:${C.ink}">${v}</td></tr>`
  ).join("");
  return r ? `<table role="presentation" width="100%" cellpadding="0" cellspacing="0">${r}</table>` : "";
}
function chip(t: string, bg = C.sky50, fg = C.brand800) {
  return `<span style="display:inline-block;background:${bg};color:${fg};border-radius:999px;padding:5px 12px;font:700 12px ${FONT};margin:0 6px 6px 0">${t}</span>`;
}
const link = (href: string, t: string) => `<a href="${esc(href)}" style="color:${C.brand800};text-decoration:none">${esc(t)}</a>`;

function layout(o: { preheader: string; eyebrow: string; title: string; meta?: string; body: string; footer: string }) {
  return `<!DOCTYPE html><html lang="sq"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><title>${esc(o.title)}</title></head>
<body style="margin:0;padding:0;background:${C.paper}">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:${C.paper}">${esc(o.preheader)}&#8199;&#65279;&#847;&#8199;&#65279;&#847;&#8199;&#65279;&#847;</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${C.paper}"><tr><td align="center" style="padding:28px 12px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border:1px solid ${C.line};border-radius:20px;overflow:hidden">
  <tr><td style="background:${C.navy};padding:26px 32px 28px">
    <div style="font:800 13px ${FONT};letter-spacing:.22em;color:#ffffff">KOSOVARE <span style="color:${C.sky}">MURSELI</span></div>
    <div style="height:3px;width:44px;background:${C.sky};border-radius:3px;margin:16px 0 18px"></div>
    <div style="font:700 11px ${FONT};letter-spacing:.2em;text-transform:uppercase;color:${C.sky}">${o.eyebrow}</div>
    <h1 style="margin:8px 0 0;font:800 26px/1.25 ${FONT};color:#ffffff">${o.title}</h1>
    ${o.meta ? `<div style="margin-top:10px;font:400 13px ${BODY};color:#b9cbdc">${o.meta}</div>` : ""}
  </td></tr>
  <tr><td style="height:28px;font-size:0;line-height:0">&nbsp;</td></tr>
  ${o.body}
  <tr><td style="padding:20px 32px 26px;border-top:1px solid ${C.line};background:${C.paper};font:400 12px/1.6 ${BODY};color:${C.mute}">${o.footer}</td></tr>
</table>
</td></tr></table></body></html>`;
}

/* ---------- 1. Zëri i qytetarëve: njoftim për ekipin ---------- */

/** saved: formulari u ruajt te paneli admin (Supabase). photoAttached: foto është bashkëngjitur në këtë email. */
export type AdminMailOpts = { saved?: boolean; photoAttached?: boolean };

export function problemAdmin(d: Data, ref: string, site: string, date?: string, o: AdminMailOpts = {}): Mail {
  const saved = o.saved !== false;
  const place = [d.fshati, d.komuna].filter(Boolean).join(", ");
  const title = `${esc(d.kategoria || "Problem")}${d.komuna ? ` në ${esc(d.komuna)}` : ""}`;
  const wa = waNumber(d.telefoni);
  const photoNote = o.photoAttached ? "Foto është bashkëngjitur në këtë email" : d.foto && saved ? "Ka foto · shihet te paneli" : "";
  const body =
    section("Vendi", rows([["Komuna", esc(d.komuna)], ["Fshati / lagjja", esc(d.fshati)], ["Vendndodhja", esc(d.vendndodhja)]])) +
    section("Përshkrimi", quote(d.pershkrimi || "") + (photoNote ? `<div style="margin-top:10px">${chip(photoNote)}</div>` : "")) +
    section("Raportuesi", rows([["Emri", esc(d.emri) || `<span style="color:${C.mute};font-weight:400">Pa emër</span>`], ["Telefoni", d.telefoni ? link(telHref(d.telefoni), d.telefoni) : undefined]]) +
      buttons([
        ...(d.telefoni ? [button(telHref(d.telefoni), "Thirr", "primary")] : []),
        ...(wa ? [button(`https://wa.me/${wa}?text=${encodeURIComponent(`Përshëndetje${d.emri ? " " + d.emri.split(" ")[0] : ""}, ju shkruajmë për raportin #${ref} (${d.kategoria}${place ? `, ${place}` : ""}).`)}`, "WhatsApp", "wa")] : []),
        ...(site && saved ? [button(`${site}/admin/raportet`, "Hap te paneli", "ghost")] : []),
      ]));
  return {
    subject: `Zëri i qytetarëve · ${d.kategoria || "Problem"}${d.komuna ? ` në ${d.komuna}` : ""} · #${ref}`,
    html: layout({
      preheader: `${(d.pershkrimi || "").slice(0, 110)}`,
      eyebrow: "Zëri i qytetarëve · Raport i ri",
      title,
      meta: `${chip(esc(d.kategoria || "Problem"), C.brand, "#ffffff")}<span style="vertical-align:top;line-height:26px">#${ref} · ${when(date)}</span>`,
      body,
      footer: saved
        ? `Raporti është ruajtur te paneli admin me statusin <b>i ri</b>. Ndryshoni statusin kur ta keni shqyrtuar, që qytetari ta dijë se po merreni me të.`
        : `Ky email është e vetmja kopje e raportit (paneli admin nuk është aktiv). Ruajeni dhe kthejini përgjigje qytetarit në telefon ose WhatsApp.`,
    }),
    text: plain([
      `ZËRI I QYTETARËVE · RAPORT I RI #${ref}`, when(date), BR,
      `Kategoria: ${d.kategoria}`, `Komuna: ${d.komuna}`, d.fshati && `Fshati / lagjja: ${d.fshati}`, d.vendndodhja && `Vendndodhja: ${d.vendndodhja}`, BR,
      "Përshkrimi:", d.pershkrimi, photoNote && `(${photoNote}.)`, BR,
      `Raportuesi: ${d.emri || "Pa emër"}`, `Telefoni: ${d.telefoni}`, site && saved && BR, site && saved && `Paneli: ${site}/admin/raportet`,
    ]),
  };
}

/* ---------- 2. Kontakti: njoftim për ekipin ---------- */

export function contactAdmin(d: Data, ref: string, site: string, date?: string, o: AdminMailOpts = {}): Mail {
  const saved = o.saved !== false;
  const first = (d.emri || "").split(/\s+/)[0];
  const place = [d.fshati, d.komuna].filter(Boolean).join(", ");
  const replyHref = `mailto:${d.email}?subject=${encodeURIComponent(`Re: Mesazhi juaj #${ref}`)}&body=${encodeURIComponent(`Përshëndetje ${first},\n\n\n\nMe respekt,\nKosovare Murseli`)}`;
  const body =
    section("Mesazhi", quote(d.mesazhi || "")) +
    section("Dërguesi", rows([
      ["Emri", esc(d.emri)],
      ["Email", d.email ? link(`mailto:${d.email}`, d.email) : undefined],
      ["Telefoni", d.telefoni ? link(telHref(d.telefoni), d.telefoni) : undefined],
      ["Profesioni", esc(d.profesioni)],
      ["Vendi", esc(place)],
      ["Njoftime", d.njoftime === "po" ? chip("Pranon njoftime me email", "#e7f7ee", "#167a40") : undefined],
    ]) + buttons([
      ...(d.email ? [button(replyHref, "Përgjigju", "primary")] : []),
      ...(d.telefoni ? [button(telHref(d.telefoni), "Thirr", "ghost")] : []),
      ...(site && saved ? [button(`${site}/admin/kontakti`, "Hap te paneli", "ghost")] : []),
    ]));
  return {
    subject: `Kontakti · Mesazh nga ${d.emri || "një qytetar"}${d.komuna ? ` (${d.komuna})` : ""} · #${ref}`,
    html: layout({
      preheader: (d.mesazhi || "").slice(0, 110),
      eyebrow: "Kontakti · Mesazh i ri",
      title: `${esc(d.emri || "Një qytetar")} ju ka shkruar`,
      meta: `#${ref} · ${when(date)}`,
      body,
      footer: `Butoni <b>Përgjigju</b> (ose "Reply" në email) i shkon direkt ${esc(first || "dërguesit")}. ${saved ? "Mesazhi është ruajtur edhe te paneli admin." : "Ky email është e vetmja kopje e mesazhit (paneli admin nuk është aktiv)."}`,
    }),
    text: plain([
      `KONTAKTI · MESAZH I RI #${ref}`, when(date), BR,
      d.mesazhi, BR,
      `Emri: ${d.emri}`, `Email: ${d.email}`, d.telefoni && `Telefoni: ${d.telefoni}`, d.profesioni && `Profesioni: ${d.profesioni}`, place && `Vendi: ${place}`,
      d.njoftime === "po" && "Pranon njoftime me email.", site && saved && BR, site && saved && `Paneli: ${site}/admin/kontakti`,
    ]),
  };
}

/* ---------- 2b. Siguria publike: njoftim për ekipin ---------- */

export function securityAdmin(d: Data, ref: string, site: string, date?: string, o: AdminMailOpts = {}): Mail {
  const saved = o.saved !== false;
  const wa = waNumber(d.telefoni);
  const first = (d.emri || "").split(/s+/)[0];
  const muted = (t: string) => `<span style="color:${C.mute};font-weight:400">${t}</span>`;

  // Shiriti "Konfidenciale"
  const banner = `<tr><td style="padding:0 32px 22px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#fff8e6;border:1px solid #f3dfa8;border-radius:12px"><tr><td style="padding:12px 16px;font:400 13px/1.5 ${BODY};color:#6b4e00"><b style="font:800 11px ${FONT};letter-spacing:.16em;text-transform:uppercase;color:#8a6400">Konfidenciale</b><br>Mos e përcillni te eprorët, institucionet apo palë të treta pa pëlqimin e dërguesit.</td></tr></table></td></tr>`;

  // Dy kutitë: Shërbimi dhe Lloji
  const tile = (k: string, v: string, accent: boolean) => `<td width="50%" valign="top" style="padding:0 ${accent ? "6px" : "0"} 0 ${accent ? "0" : "6px"}"><div style="background:${accent ? C.brand800 : C.sky50};border-radius:14px;padding:14px 16px"><div style="font:700 10px ${FONT};letter-spacing:.18em;text-transform:uppercase;color:${accent ? C.sky : C.mute}">${k}</div><div style="margin-top:6px;font:800 17px/1.3 ${FONT};color:${accent ? "#ffffff" : C.navy}">${v}</div></div></td>`;
  const tiles = `<tr><td style="padding:0 32px 24px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>${tile("Ku shërben", esc(d.sherbimi || "—"), true)}${tile("Për çka", esc(d.lloji || "—"), false)}</tr></table></td></tr>`;

  // Karta e kontaktit me numrin e madh
  const place = [d.komuna, d.njesia].filter(Boolean).map((x) => esc(x)).join(" · ");
  const contactCard = `<div style="border:1px solid ${C.line};border-radius:16px;padding:18px 20px">
    <div style="font:700 16px ${FONT};color:${C.ink}">${esc(d.emri) || muted("Pa emër")}</div>
    ${d.telefoni ? `<div style="margin-top:6px"><a href="${esc(telHref(d.telefoni))}" style="font:800 24px ${FONT};letter-spacing:.02em;color:${C.brand800};text-decoration:none">${esc(d.telefoni)}</a></div>` : ""}
    ${place ? `<div style="margin-top:6px;font:400 13px ${BODY};color:${C.mute}">${place}</div>` : ""}
    ${buttons([
      ...(d.telefoni ? [button(telHref(d.telefoni), "Thirr", "primary")] : []),
      ...(wa ? [button(`https://wa.me/${wa}?text=${encodeURIComponent(`Përshëndetje${first ? " " + first : ""}, ju shkruajmë për kërkesën #${ref}.`)}`, "WhatsApp", "wa")] : []),
      ...(site && saved ? [button(`${site}/admin/siguria`, "Hap te paneli", "ghost")] : []),
    ])}
  </div>`;

  const body = banner + tiles + section("Kërkesa", quote(d.kerkesa || "")) + section("Kthejini përgjigje", contactCard);
  return {
    subject: `Siguria publike · ${d.sherbimi || "Kërkesë"}${d.lloji ? ` · ${d.lloji}` : ""} · #${ref}`,
    html: layout({
      preheader: `${d.sherbimi || ""} · ${d.lloji || ""}: ${(d.kerkesa || "").slice(0, 90)}`,
      eyebrow: "Siguria publike · Kërkesë e re",
      title: esc(d.lloji || "Kërkesë e re"),
      meta: `#${ref} · ${when(date)}`,
      body,
      footer: `Ky email u dërgua nga formulari “Siguria publike” në faqe. ${saved ? "Kërkesa është ruajtur edhe te paneli admin." : "Ky email është e vetmja kopje (paneli admin nuk është aktiv)."}`,
    }),
    text: plain([
      `SIGURIA PUBLIKE · KËRKESË E RE #${ref}`, when(date), "KONFIDENCIALE: mos e përcillni pa pëlqimin e dërguesit.", BR,
      `Ku shërben: ${d.sherbimi}`, `Për çka: ${d.lloji}`, BR,
      "Kërkesa:", d.kerkesa, BR,
      `Emri: ${d.emri || "Pa emër"}`, `Telefoni: ${d.telefoni}`, d.komuna && `Komuna: ${d.komuna}`, d.njesia && `Njësia / stacioni: ${d.njesia}`,
      site && saved && BR, site && saved && `Paneli: ${site}/admin/siguria`,
    ]),
  };
}

/* ---------- 3. Kontakti: konfirmim për qytetarin ---------- */

export function contactReply(d: Data, ref: string, site: string, contact: MailContact): Mail {
  const first = (d.emri || "").split(/\s+/)[0];
  const wa = contact.whatsapp ? contact.whatsapp.replace(/\D/g, "") : "";
  const socials = ([["Facebook", contact.facebook], ["Instagram", contact.instagram], ["TikTok", contact.tiktok]] as const)
    .filter(([, h]) => h).map(([n, h]) => link(h!, n)).join(" &nbsp;·&nbsp; ");
  const body =
    `<tr><td style="padding:0 32px 22px;font:400 16px/1.65 ${BODY};color:${C.ink}">
      Mesazhi juaj arriti. E lexoj vetë dhe ju kthej përgjigje sa më shpejt, në këtë adresë email${d.telefoni ? " ose në telefon" : ""}.
    </td></tr>
    <tr><td style="padding:0 32px 26px">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:1px solid ${C.line};border-radius:14px"><tr>
        <td style="padding:16px 18px;font:400 13px ${BODY};color:${C.mute}">Numri i mesazhit</td>
        <td align="right" style="padding:16px 18px;font:800 20px ${FONT};letter-spacing:.06em;color:${C.brand800}">#${ref}</td>
      </tr></table>
    </td></tr>` +
    section("Mesazhi juaj", quote(d.mesazhi || "")) +
    ((contact.phone || wa) ? section("Për diçka urgjente", buttons([
      ...(wa ? [button(`https://wa.me/${wa}?text=${encodeURIComponent(`Përshëndetje, kam dërguar mesazhin #${ref}.`)}`, "Shkruaj në WhatsApp", "wa")] : []),
      ...(contact.phone ? [button(telHref(contact.phone), `Thirr ${esc(contact.phone)}`, "ghost")] : []),
    ])) : "") +
    `<tr><td style="padding:0 32px 28px;font:400 15px/1.6 ${BODY};color:${C.ink}">Me respekt,<br><b style="font-family:${FONT}">Kosovare Murseli</b><br><span style="color:${C.mute};font-size:13px">Deputete e Kuvendit të Republikës së Kosovës</span></td></tr>`;
  return {
    subject: `E morëm mesazhin tuaj · #${ref}`,
    html: layout({
      preheader: `Faleminderit${first ? ", " + first : ""}. Numri i mesazhit: #${ref}.`,
      eyebrow: "Kontakti",
      title: `Faleminderit${first ? `, ${esc(first)}` : ""}!`,
      body,
      footer: `${socials ? `Më ndiqni: ${socials}<br>` : ""}Këtë email e morët sepse dërguat një mesazh${site ? ` te ${link(site, site.replace(/^https?:\/\//, ""))}` : ""}. Nëse nuk ishit ju, mund ta injoroni.`,
    }),
    text: plain([
      `Faleminderit${first ? ", " + first : ""}!`, BR,
      "Mesazhi juaj arriti. E lexoj vetë dhe ju kthej përgjigje sa më shpejt.", BR,
      `Numri i mesazhit: #${ref}`, BR, "Mesazhi juaj:", d.mesazhi || "", BR,
      wa && `WhatsApp: https://wa.me/${wa}`, contact.phone && `Telefoni: ${contact.phone}`, BR,
      "Me respekt,", "Kosovare Murseli", "Deputete e Kuvendit të Republikës së Kosovës",
    ]),
  };
}
