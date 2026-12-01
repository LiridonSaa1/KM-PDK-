import { about, career, extras, person } from "@/content/site";
import type { KnowledgeItem } from "@/content/knowledge";

/* =====================================================================
   ASISTENTI "PYETNI PËR KOSOVAREN" – PA AI
   Përgjigjet ndërtohen vetëm nga biografia (content/site.ts) dhe baza e njohurive
   (paneli admin › Pyet, ose content/knowledge.ts). Pyetja krahasohet me fjalët kyçe
   të çdo teme; hyrjet e bazës së njohurive kanë fjalët e tyre kyçe.
   ===================================================================== */

/** found: false = baza s'ka përgjigje (atëherë route-i provon AI-në me internet, lib/ai.ts) */
export type Answer = { text: string; source: string; found?: boolean };
type Contact = { phone?: string; email?: string; hours?: string };

/** Pa shkronja të mëdha dhe pa ë/ç, që "Kaçanik" = "kacanik" */
export const norm = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/ë/g, "e").replace(/ç/g, "c");

const MONTHS = ["janar", "shkurt", "mars", "prill", "maj", "qershor", "korrik", "gusht", "shtator", "tetor", "nëntor", "dhjetor"];
const fmtDate = (d: string) => {
  if (!d) return "";
  const [y, m, day] = d.split("-");
  return day ? `${+day} ${MONTHS[+m - 1]} ${y}` : m ? `${MONTHS[+m - 1]} ${y}` : y;
};
/** "Deputete e Kuvendit…" -> "deputete e Kuvendit…" (vetëm shkronja e parë) */
const lowerFirst = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);
/** Fjala kyçe gjendet vetëm në fillim të një fjale: "age" s'gjen "pagën" */
const has = (q: string, key: string) => q.includes(" " + norm(key).trim());

const fromKb = (k: KnowledgeItem): Answer => ({
  text: k.status === "verifikuar" ? k.text : `Sipas ${k.source}${k.date ? ` (${fmtDate(k.date)})` : ""}: ${k.text}`,
  source: `Burimi: ${k.source}${k.date ? `, ${fmtDate(k.date)}` : ""} · ${k.status === "verifikuar" ? "i verifikuar" : "raportuar nga media"}`,
});

const OFFICIAL = "Burimi: faqja zyrtare";
type Topic = { keys: string[]; answer: (q: string) => Answer | null; w?: number };

/** Hyrjet e bazës që përdoren brenda temave të biografisë (s'bëhen tema më vete) */
const MERGED = ["Kuvendi", "Prejardhja dhe familja"];

function topics(kb: KnowledgeItem[], contact: Contact): Topic[] {
  const find = (topic: string) => kb.find((k) => k.topic === topic && k.publish);
  const birth = about.timeline[0];
  const today = about.timeline[about.timeline.length - 1];

  const builtIn: Topic[] = [
    {
      keys: ["pershendetje", "tung", "mirdita", "miredita", "hello", "hi", "ckemi", "si je"],
      answer: () => ({ text: `Përshëndetje! Mund të më pyesni për biografinë, arsimin, përvojën, angazhimin politik dhe deklaratat publike të ${person.firstName} ${person.lastName}.`, source: "" }),
    },
    {
      keys: ["lind", "nga eshte", "prej nga", "vendlind", "datelind", "sa vjec", "mosha", "kacanik", "doganaj", "born", "where is she from", "age"],
      answer: () => ({ text: `${person.firstName} ${person.lastName} ka lindur më 15 gusht 1990 në Doganaj të Kaçanikut, ${lowerFirst(birth.s.replace(/^Më 15 gusht 1990,\s*/, ""))}`, source: OFFICIAL }),
    },
    {
      keys: ["studi", "arsim", "shkoll", "universitet", "fakultet", "diplom", "bachelor", "master", "doktor", "phd", "osijek", "drejtesi", "shkenca politike", "educat", "study", "degree"],
      answer: () => ({
        text: "Ka studiuar Ekonomi në Universitetin e Prishtinës: Bachelor (2011) dhe Master (2014). Ka studiuar edhe Drejtësi dhe Shkenca Politike në Universitetin e Prishtinës, dhe është doktorante në Ekonomi në Universitetin e Osijekut, Kroaci.",
        source: OFFICIAL,
      }),
    },
    {
      keys: ["pune", "punon", "punoi", "karrier", "pervoj", "atk", "tatim", "masht", "ministri", "buxhet", "mbrojtj", "shendetesi", "bqk", "sigurim", "analist", "profesion", "job", "work", "career"],
      answer: (q) => {
        const now = career.find((c) => "now" in c && c.now);
        if (now && ["tani", "sot", "aktualisht", "now", "current"].some((k) => has(q, k)))
          return { text: `Sot është ${lowerFirst(person.title)} dhe njëkohësisht ${lowerFirst(now.t)} (${now.s}).`, source: OFFICIAL };
        return { text: `Përvoja e saj: ${career.map((c) => `${c.y}: ${c.t} (${c.s})`).join("; ")}.`, source: OFFICIAL };
      },
    },
    {
      keys: ["kuvend", "deputet", "legjislatur", "zgjedh", "mandat", "parliament", "mp"],
      answer: () => {
        const k = find("Kuvendi");
        const extra = k ? ` ${k.text.split(". ").slice(1).join(". ")}` : "";
        return { text: `Është ${lowerFirst(person.title)} në Legjislaturën IX, me Partinë Demokratike të Kosovës (PDK).${extra}`, source: k ? `${OFFICIAL}; ${k.source}${k.date ? `, ${fmtDate(k.date)}` : ""}` : OFFICIAL };
      },
    },
    {
      keys: ["familj", "baba", "babai", "prind", "veteran", "uck", "izjah", "deshmor", "luft", "brigad"],
      answer: () => {
        const k = find("Prejardhja dhe familja");
        return { text: `${about.text[0]}${k ? ` ${k.text}` : ""}`, source: k ? `${OFFICIAL}; ${k.source} (raportuar nga media)` : OFFICIAL };
      },
    },
    { keys: ["siguri", "osbe", "polici", "trajner", "vullnetar", "norvegj"], answer: () => ({ text: extras[0].s, source: OFFICIAL }) },
    { keys: ["praktik", "avokat", "gjykat", "intern"], answer: () => ({ text: `Praktika: ${extras[1].s}`, source: OFFICIAL }) },
    {
      keys: ["program", "plan", "prioritet", "cfare do te bej"],
      answer: () => ({ text: "Programi i saj përfundimtar ende nuk është publikuar në këtë faqe. Kur të publikohet, do ta gjeni te seksioni “Programi im”.", source: "" }),
    },
    {
      keys: ["vota", "votat", "rezultat", "sa vota", "kqz"],
      answer: () => ({ text: "Nuk kemi ende rezultate të verifikuara zgjedhore për të. Rezultatet zyrtare mund t'i shihni te Komisioni Qendror i Zgjedhjeve (kqz-ks.org).", source: "" }),
    },
    {
      keys: ["komision", "ligj", "amendament", "iniciativ", "pyetje parlamentare", "votim", "votoi"],
      answer: () => ({ text: "Ende nuk ka një listë të verifikuar të komisioneve, ligjeve, iniciativave dhe votimeve të saj në Kuvend. Për këtë mund ta shihni profilin zyrtar te kuvendikosoves.org ose t'i shkruani drejtpërdrejt.", source: "" }),
    },
    {
      keys: ["kontakt", "telefon", "numr", "email", "e-mail", "mail", "whatsapp", "viber", "facebook", "instagram", "tiktok", "takim", "zyr", "shkruaj", "contact"],
      answer: () => ({
        text: [
          contact.phone && `Telefoni, WhatsApp dhe Viber: ${contact.phone}`,
          contact.email && `Email: ${contact.email}`,
          contact.hours && `Ditë e hapur: ${contact.hours}`,
          "Rrjetet sociale: Facebook, Instagram dhe TikTok (lidhjet te seksioni Kontakti)",
        ].filter(Boolean).join(". ") + ".",
        source: OFFICIAL,
      }),
    },
    {
      keys: ["kush eshte", "kush osht", "biografi", "prezanto", "tregom per", "who is"],
      answer: () => ({ text: `${person.firstName} ${person.lastName} është ${lowerFirst(person.title)} (${person.party}). ${today.s}`, source: OFFICIAL }),
    },
  ];

  // Çdo hyrje e publikuar e bazës bëhet temë me fjalët e veta kyçe (peshë më e lartë se temat e përgjithshme)
  const fromBase: Topic[] = kb
    .filter((k) => k.publish && !MERGED.includes(k.topic) && k.keys?.length)
    .map((k) => ({ keys: k.keys, w: 1.5, answer: () => fromKb(k) }));

  return [...builtIn, ...fromBase];
}

const PROBLEM_KEYS = ["rrug", "uji", "ujesjell", "ndricim", "kanalizim", "problem", "grop"];

export function answer(question: string, kb: KnowledgeItem[], contact: Contact): Answer {
  const q = ` ${norm(question).replace(/[^a-z0-9]+/g, " ")} `;
  if (PROBLEM_KEYS.some((k) => has(q, k)) && !has(q, "kush")) {
    return { text: "Për probleme në komunën tuaj (rrugë, ujë, ndriçim etj.) përdorni formën “Raporto” në këtë faqe. Çdo raport lexohet dhe ju kthehet përgjigje.", source: "" };
  }

  const list = topics(kb, contact);
  const scored = list
    .map((t, i) => ({ t, i, score: t.keys.filter((k) => has(q, k)).length * (t.w ?? 1) }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score || a.i - b.i);

  // Dy tema vetëm kur pyetja kërkon qartë dy gjëra ("… dhe …"); përshëndetja vetëm kur s'ka pyetje tjetër
  const asksTwo = / (dhe|edhe|and) /.test(q) || (question.match(/\?/g) ?? []).length > 1;
  const picks = scored.filter((x) => x.i !== 0 || scored.length === 1).slice(0, asksTwo ? 2 : 1);
  const parts = picks.map((x) => x.t.answer(q)).filter((a): a is Answer => !!a);

  if (!parts.length) {
    return {
      text: `Për këtë nuk kam të dhëna të konfirmuara. Mund të pyesni për lindjen, arsimin, përvojën e punës, Kuvendin, qëndrimin ndaj PDK-së ose kontaktin. Për pyetje të tjera, shkruani te ${contact.email || "seksioni Kontakti"}.`,
      source: "",
      found: false,
    };
  }
  return { text: parts.map((p) => p.text).join("\n\n"), source: [...new Set(parts.map((p) => p.source).filter(Boolean))].join(" · ") };
}
