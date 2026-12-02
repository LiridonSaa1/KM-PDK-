/* =====================================================================
   SKEMAT E SEKSIONEVE QË NDRYSHOHEN NGA PANELI
   E njëjta skemë ndërton formularin (SectionEditor) dhe pastron të dhënat
   në server para ruajtjes (sanitize), ndaj fushat e reja shtohen vetëm këtu.
   ===================================================================== */

export type FieldDef =
  | { k: string; label: string; type: "text"; max?: number; hint?: string; wide?: boolean; required?: boolean }
  | { k: string; label: string; type: "textarea"; max?: number; hint?: string; rows?: number; required?: boolean }
  | { k: string; label: string; type: "icon"; hint?: string }
  | { k: string; label: string; type: "bool"; hint?: string }
  | { k: string; label: string; type: "tags"; hint?: string }
  | { k: string; label: string; type: "list"; item: FieldDef[]; titleKey: string; add: string; max?: number; hint?: string };

export type SectionDef = {
  title: string;
  intro: string;
  /** "list" = vlera është listë elementesh; "object" = objekt me fusha (ndonjëra mund të jetë listë) */
  root: { type: "list"; item: FieldDef[]; titleKey: string; add: string; max?: number } | { type: "object"; fields: FieldDef[] };
  /** Ku shfaqet në faqe */
  anchor: string;
};

export const ICON_NAMES = ["heart", "trend", "scale", "users", "shield", "landmark", "briefcase", "road", "health", "sprout", "school", "globe", "droplet", "bulb", "plus", "siren", "flame", "lock", "eyeoff", "phone"] as const;

const ROW: FieldDef[] = [
  { k: "y", label: "Viti / etiketa", type: "text", max: 20, hint: "p.sh. 2014, Sot, Në përfundim" },
  { k: "t", label: "Titulli", type: "text", max: 160, required: true },
  { k: "s", label: "Institucioni", type: "text", max: 200 },
  { k: "d", label: "Përshkrimi (del kur hapet rreshti)", type: "textarea", max: 800, rows: 3 },
  { k: "now", label: "E theksuar (etiketë me ngjyrë)", type: "bool" },
];

export const SECTIONS = {
  about: {
    title: "Për mua",
    intro: "Titulli, hyrja dhe rrugëtimi në vite. Hapi i fundit në listë del si “sot”.",
    anchor: "#per-mua",
    root: {
      type: "object",
      fields: [
        { k: "title", label: "Titulli", type: "text", max: 120, required: true },
        { k: "accent", label: "Vazhdimi i titullit (me ngjyrë)", type: "text", max: 120 },
        { k: "intro", label: "Hyrja", type: "textarea", max: 600, rows: 3 },
        {
          k: "timeline", label: "Rrugëtimi në vite", type: "list", titleKey: "t", add: "Shto hap", max: 12,
          item: [
            { k: "y", label: "Viti", type: "text", max: 12, required: true },
            { k: "k", label: "Etiketa e shkurtër", type: "text", max: 30, hint: "p.sh. Master, Kuvendi" },
            { k: "t", label: "Titulli", type: "text", max: 160, required: true },
            { k: "s", label: "Përshkrimi", type: "textarea", max: 600, rows: 3 },
          ],
        },
      ],
    },
  },
  values: {
    title: "Vlerat",
    intro: "Kartat e vlerave nën kryefaqe. Më mirë 3 deri në 5.",
    anchor: "#vlerat",
    root: {
      type: "list", titleKey: "title", add: "Shto vlerë", max: 8,
      item: [
        { k: "icon", label: "Ikona", type: "icon" },
        { k: "title", label: "Vlera", type: "text", max: 40, required: true },
        { k: "text", label: "Teksti", type: "textarea", max: 300, rows: 2 },
      ],
    },
  },
  profile: {
    title: "Profili profesional",
    intro: "Skedat Përvoja dhe Arsimi. Rreshti i parë hapet vetë në kompjuter.",
    anchor: "#profili",
    root: {
      type: "object",
      fields: [
        { k: "intro", label: "Hyrja", type: "textarea", max: 500, rows: 2 },
        {
          k: "stats", label: "Shifrat", type: "list", titleKey: "v", add: "Shto shifër", max: 4,
          item: [
            { k: "v", label: "Shifra", type: "text", max: 12, required: true, hint: "p.sh. 10+" },
            { k: "k", label: "Përshkrimi", type: "text", max: 60 },
          ],
        },
        { k: "work", label: "Përvoja", type: "list", titleKey: "t", add: "Shto përvojë", max: 20, item: ROW },
        { k: "edu", label: "Arsimi", type: "list", titleKey: "t", add: "Shto shkollim", max: 20, item: ROW },
      ],
    },
  },
  program: {
    title: "Programi im",
    intro: "Fushat strategjike. Emri i shkurtër del vertikalisht te panelet e mbyllura në kompjuter.",
    anchor: "#programi",
    root: {
      type: "list", titleKey: "t", add: "Shto fushë", max: 10,
      item: [
        { k: "icon", label: "Ikona", type: "icon" },
        { k: "t", label: "Titulli", type: "text", max: 120, required: true },
        { k: "short", label: "Emri i shkurtër", type: "text", max: 20, required: true, hint: "Një fjalë, p.sh. Ekonomia" },
        { k: "s", label: "Përshkrimi", type: "textarea", max: 600, rows: 3 },
        { k: "tags", label: "Çka përfshin", type: "tags", hint: "Ndani me presje: Shkollat, Universitetet, …" },
      ],
    },
  },
  security: {
    title: "Siguria publike",
    intro: "Teksti i seksionit, premtimet, shërbimet që zgjidhen dhe llojet e kërkesave.",
    anchor: "#siguria",
    root: {
      type: "object",
      fields: [
        { k: "title", label: "Titulli", type: "text", max: 120, required: true },
        { k: "accent", label: "Vazhdimi i titullit (me ngjyrë)", type: "text", max: 120 },
        { k: "lead", label: "Hyrja", type: "textarea", max: 600, rows: 3 },
        {
          k: "promises", label: "Premtimet", type: "list", titleKey: "t", add: "Shto premtim", max: 6,
          item: [
            { k: "icon", label: "Ikona", type: "icon" },
            { k: "t", label: "Titulli", type: "text", max: 80, required: true },
            { k: "s", label: "Teksti", type: "textarea", max: 300, rows: 2 },
          ],
        },
        {
          k: "services", label: "Ku shërbeni? (zgjedhjet)", type: "list", titleKey: "v", add: "Shto shërbim", max: 8,
          item: [
            { k: "icon", label: "Ikona", type: "icon" },
            { k: "v", label: "Emri", type: "text", max: 40, required: true },
            { k: "s", label: "Përshkrimi i shkurtër", type: "text", max: 80 },
          ],
        },
        { k: "types", label: "Llojet e kërkesave", type: "tags", hint: "Ndani me presje: Kushtet e punës, Pagat, …" },
      ],
    },
  },
} satisfies Record<string, SectionDef>;

export type SectionKey = keyof typeof SECTIONS;
export const isSectionKey = (k: string): k is SectionKey => k in SECTIONS;

/* ---------- Pastrimi në server ---------- */

type Obj = Record<string, unknown>;
const asObj = (v: unknown): Obj => (v && typeof v === "object" && !Array.isArray(v) ? (v as Obj) : {});
const asStr = (v: unknown, max: number) => (typeof v === "string" ? v : "").replace(/\r\n/g, "\n").trim().slice(0, max);

function cleanFields(fields: FieldDef[], raw: unknown, path: string): Obj {
  const src = asObj(raw);
  const out: Obj = {};
  for (const f of fields) {
    const v = src[f.k];
    switch (f.type) {
      case "text":
      case "textarea": {
        const s = asStr(v, f.max ?? (f.type === "text" ? 300 : 2000));
        if (f.required && !s) throw new Error(`Plotësoni “${f.label}”${path}.`);
        out[f.k] = s;
        break;
      }
      case "icon":
        out[f.k] = (ICON_NAMES as readonly string[]).includes(v as string) ? v : "plus";
        break;
      case "bool":
        if (v === true) out[f.k] = true;
        break;
      case "tags":
        out[f.k] = (Array.isArray(v) ? v : []).map((t) => asStr(t, 60)).filter(Boolean).slice(0, 12);
        break;
      case "list":
        out[f.k] = cleanList(f.item, f.titleKey, f.max ?? 30, v, f.label);
        break;
    }
  }
  return out;
}

function cleanList(item: FieldDef[], titleKey: string, max: number, raw: unknown, label: string) {
  const list = Array.isArray(raw) ? raw.slice(0, max) : [];
  return list.map((x, i) => cleanFields(item, x, ` te “${label}”, rreshti ${i + 1}${asStr(asObj(x)[titleKey], 40) ? ` (${asStr(asObj(x)[titleKey], 40)})` : ""}`));
}

/** Kthen vlerën e pastruar sipas skemës, ose hedh gabim me mesazh për adminin. */
export function sanitize(key: SectionKey, raw: unknown): unknown {
  const def: SectionDef = SECTIONS[key];
  if (def.root.type === "list") {
    const list = cleanList(def.root.item, def.root.titleKey, def.root.max ?? 30, raw, def.title);
    if (!list.length) throw new Error("Lista nuk mund të jetë bosh.");
    return list;
  }
  return cleanFields(def.root.fields, raw, "");
}
