import { contactAdmin, problemAdmin, securityAdmin } from "@/lib/email-templates";

export const dynamic = "force-dynamic";

/* Shembull si duket emaili që vjen kur plotësohet një formular (vetëm për panelin, me të dhëna shembull) */
const now = () => new Date().toISOString();
const SAMPLES = {
  security: () =>
    securityAdmin({
      sherbimi: "Policia", lloji: "Pagat dhe kompensimet", emri: "Arben Krasniqi", telefoni: "044 123 456", komuna: "Kaçanik", njesia: "Stacioni Kaçanik",
      kerkesa: "Përshëndetje. Orët shtesë dhe turnet e natës nuk na paguhen që disa muaj. Kemi njoftuar eprorët, por ende nuk ka përgjigje.\nJu lutem ta ngrini këtë çështje te ministria.",
    }, "A1B2C3", "", now()),
  problem: () =>
    problemAdmin({ kategoria: "Infrastrukturë", komuna: "Kaçanik", fshati: "Stagovë", vendndodhja: "Rruga kryesore", pershkrimi: "Rruga kryesore e fshatit është me gropa që një vit.", emri: "Arben Krasniqi", telefoni: "044 123 456" }, "A1B2C3", "", now()),
  contact: () =>
    contactAdmin({ emri: "Arben Krasniqi", email: "arben@example.com", telefoni: "044 123 456", profesioni: "Mësues", komuna: "Kaçanik", mesazhi: "Do të doja një takim në zyrë javën që vjen." }, "A1B2C3", "", now()),
};

export async function GET(_req: Request, ctx: { params: Promise<{ type: string }> }) {
  const { type } = await ctx.params;
  if (!(type in SAMPLES)) return new Response("Not found", { status: 404 });
  const mail = SAMPLES[type as keyof typeof SAMPLES]();
  return new Response(mail.html, { headers: { "content-type": "text/html; charset=utf-8", "x-robots-tag": "noindex" } });
}
