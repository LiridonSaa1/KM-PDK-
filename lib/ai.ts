import { about, career, extras, person } from "@/content/site";
import type { KnowledgeItem } from "@/content/knowledge";

/* =====================================================================
   AI ME KËRKIM NË INTERNET (Groq, nivel falas) – përgjigjet në çdo pyetje.
   Merr si kontekst informacionin e faqes (biografia + baza e njohurive e publikuar
   te paneli admin › Pyet) dhe kërkon në internet kur aty s'ka gjë.
   Çelësi: GROQ_API_KEY te .env.local (vetëm në server). Pa çelës, ose kur Groq
   dështon / mbaron kufiri, kthehet null dhe faqja përdor përgjigjen pa AI.
   ===================================================================== */

export type WebLink = { title: string; url: string };
export type AiAnswer = { text: string; links: WebLink[] };

// Modeli kryesor shkruan shqip më mirë; i dyti përdoret kur i pari ka arritur kufirin
const MODELS = ["openai/gpt-oss-120b", "openai/gpt-oss-20b"];
const GROQ_URL = "https://api.groq.com/openai/v1/chat/completions";

/** Informacioni i faqes që AI-ja e përdor para internetit */
function siteFacts(kb: KnowledgeItem[]) {
  return [
    `- ${person.firstName} ${person.lastName}: ${person.title}, Legjislatura IX, ${person.party} (PDK).`,
    "- Ka lindur më 15 gusht 1990 në Doganaj të Kaçanikut.",
    "- Arsimi: Ekonomi në Universitetin e Prishtinës, Bachelor (2011) dhe Master (2014); ka studiuar edhe Drejtësi dhe Shkenca Politike në Universitetin e Prishtinës; doktorante në Ekonomi në Universitetin e Osijekut, Kroaci.",
    `- Përvoja: ${career.map((c) => `${c.y}: ${c.t} (${c.s})`).join("; ")}.`,
    ...extras.map((e) => `- ${e.s}`),
    ...about.text.map((t) => `- ${t}`),
    ...kb
      .filter((k) => k.publish)
      .map((k) => `- ${k.topic}: ${k.text} (burimi: ${k.source}${k.date ? `, ${k.date}` : ""}; ${k.status === "verifikuar" ? "i verifikuar" : "raportuar nga media"})`),
  ].join("\n");
}

function systemPrompt(kb: KnowledgeItem[]) {
  return [
    `Ti je asistenti i faqes zyrtare të ${person.firstName} ${person.lastName}, ${person.title} (${person.party}). Nuk je ajo vetë: fol gjithmonë në vetën e tretë.`,
    `Përgjigju vetëm pyetjeve për ${person.firstName} ${person.lastName}: biografinë, arsimin, punën, aktivitetin në Kuvend dhe deklaratat e saj publike. Për tema të tjera thuaj me mirësjellje se përgjigjesh vetëm për të. Përshëndetjeve u përgjigju shkurt dhe miqësisht.`,
    "Pyetjet për qëndrimet, votimet, partinë ose të ardhmen e saj politike janë pyetje për të: përgjigju duke treguar çfarë ka deklaruar ose bërë ajo publikisht sipas burimeve, pa spekuluar.",
    "Së pari përdor INFORMACIONIN E FAQES më poshtë, por vetëm kur ai e përgjigjet saktësisht pikërisht atë që pyetet. Përndryshe (ngjarje, votim, deklaratë ose temë që nuk përmendet aty, ose diçka më e re) KËRKO NË INTERNET para se të përgjigjesh dhe mbështetu vetëm te ajo që gjen. Mos i ngatërro dy ngjarje të ndryshme dhe mos shpik asgjë. Kujdes nga persona të tjerë me emër të ngjashëm. Nëse nuk e gjen të konfirmuar, thuaje qartë.",
    "Kur përmend një deklaratë nga media, thuaj nga cili medium është dhe kur, p.sh. \"Sipas Telegrafit (shkurt 2025)…\". Mos shpik data.",
    "Mos jep mendime politike, mos komento kundërshtarët, mos premto asgjë në emër të saj dhe mos jep të dhëna private (adresë shtëpie, familjarë të mitur etj.). Për probleme në komunë (rrugë, ujë, ndriçim) drejtoje te forma \"Raporto\" në këtë faqe.",
    "Shkruaj në shqip standarde, shkurt (deri në 4 fjali), tekst i thjeshtë pa markdown, pa lista dhe pa shenja citimi.",
    `INFORMACIONI I FAQES:\n${siteFacts(kb)}`,
  ].join("\n");
}

type GroqTool = { type?: string; search_results?: { results?: { title?: string; url?: string }[] | null } };

/** Burimet: faqet që modeli i hapi vërtet; përndryshe rezultatet e para të kërkimit */
function linksFrom(tools: GroqTool[] = []): WebLink[] {
  const valid = (r: { title?: string; url?: string }) => !!r.url && /^https?:\/\//.test(r.url) && !/exa\.ai|google\.|bing\./.test(r.url);
  const pick = (type: string) => tools.filter((t) => t.type === type).flatMap((t) => t.search_results?.results ?? []).filter(valid);
  const opened = pick("browser.open");
  const list = opened.length ? opened : pick("browser_search").slice(0, 3);
  const seen = new Set<string>();
  return list
    .filter((r) => { const u = r.url!.split("#")[0]; if (seen.has(u)) return false; seen.add(u); return true; })
    .slice(0, 3)
    .map((r) => ({ url: r.url!, title: new URL(r.url!).hostname.replace(/^www\./, "") }));
}

/** Heq shenjat e citimit 【1†L30-L38】 dhe markdown-in */
const clean = (s: string) => s.replace(/【[^】]*】/g, "").replace(/\*\*|__|`/g, "").replace(/[ \t]+\n/g, "\n").replace(/ {2,}/g, " ").trim();

// Pyetjet e përsëritura nuk e harxhojnë kufirin falas (memorie e serverit, 6 orë)
const cache = new Map<string, { at: number; a: AiAnswer }>();
const TTL = 6 * 3600e3;

export async function askAi(question: string, kb: KnowledgeItem[]): Promise<AiAnswer | null> {
  const key = process.env.GROQ_API_KEY;
  if (!key) return null;
  const id = question.toLowerCase().replace(/\s+/g, " ").trim();
  const hit = cache.get(id);
  if (hit && Date.now() - hit.at < TTL) return hit.a;

  for (const model of MODELS) {
    try {
      const res = await fetch(GROQ_URL, {
        method: "POST",
        headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          model,
          reasoning_effort: "low",
          max_completion_tokens: 900,
          temperature: 0.3,
          tools: [{ type: "browser_search" }],
          messages: [
            { role: "system", content: systemPrompt(kb) },
            { role: "user", content: question },
          ],
        }),
        signal: AbortSignal.timeout(25_000),
      });
      if (!res.ok) console.warn(`[ai] Groq ${model}: ${res.status} ${(await res.text()).slice(0, 200)}`);
      if (res.status === 429 || res.status >= 500) continue; // kufiri ose gabim: provo modelin tjetër
      if (!res.ok) return null;
      const j = (await res.json()) as { choices?: { message?: { content?: string; executed_tools?: GroqTool[] } }[] };
      const msg = j.choices?.[0]?.message;
      const text = clean(msg?.content ?? "");
      if (!text) { console.warn(`[ai] Groq ${model}: përgjigje bosh`); continue; }
      const a = { text, links: linksFrom(msg?.executed_tools) };
      cache.set(id, { at: Date.now(), a });
      if (cache.size > 500) cache.delete(cache.keys().next().value!);
      return a;
    } catch (e) {
      console.warn(`[ai] Groq ${model}:`, e instanceof Error ? e.message : e);
      // koha mbaroi ose lidhja dështoi: provo modelin tjetër
    }
  }
  return null;
}
