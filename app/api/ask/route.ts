import { askAi } from "@/lib/ai";
import { readContent } from "@/lib/content-store";
import { clientIp, rateLimited } from "@/lib/store";

export const runtime = "nodejs";

/* Asistenti "Pyetni për Kosovaren": përgjigjet vetëm Groq (lib/ai.ts), me informacionin
   e faqes si kontekst dhe kërkim në internet kur aty s'ka gjë. */
export async function POST(req: Request) {
  const ip = clientIp(req.headers);
  // Kufiri falas i Groq është i vogël: maks 20 pyetje për person në 10 minuta
  if (rateLimited(ip + "ask", 20, 10 * 60e3))
    return Response.json({ text: "Keni bërë shumë pyetje. Provoni përsëri pas pak minutash.", source: "" }, { status: 429 });
  let q = "";
  try {
    const body = (await req.json()) as { q?: unknown };
    q = typeof body.q === "string" ? body.q.slice(0, 600) : "";
  } catch {}
  if (!q.trim()) return Response.json({ text: "Shkruani një pyetje.", source: "" }, { status: 400 });

  const ai = await askAi(q, await readContent("knowledge"));
  if (!ai)
    return Response.json({ text: "Asistenti nuk është i disponueshëm për momentin. Provoni përsëri pas një minute.", source: "" }, { status: 503 });
  return Response.json(
    ai.links.length
      ? { text: ai.text, source: "Nga interneti · verifikoni te burimi", links: ai.links, web: true }
      : { text: ai.text, source: "Burimi: informacioni i faqes" },
  );
}
