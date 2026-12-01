import type { Metadata } from "next";
import { readContent, type KbItem } from "@/lib/content-store";
import { answer } from "@/lib/answers";
import { deleteKnowledge, saveKnowledge } from "../actions";
import ConfirmButton from "../ConfirmButton";
import { Card, Field, Shell, btnCls, btnGhost, inputCls, type Flash } from "../ui";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Pyet · Paneli", robots: { index: false } };

function KbForm({ k }: { k?: KbItem }) {
  return (
    <form action={saveKnowledge} className="grid gap-3 md:grid-cols-2">
      {k && <input type="hidden" name="id" value={k.id} />}
      <Field label="Tema" className="md:col-span-2"><input name="topic" required maxLength={120} defaultValue={k?.topic} placeholder="p.sh. Qëndrimi për rininë" className={inputCls} /></Field>
      <Field label="Teksti" className="md:col-span-2" hint="Ky tekst shfaqet si përgjigje. Shkruani vetëm atë që është thënë ose publikuar."><textarea name="text" required rows={3} maxLength={1500} defaultValue={k?.text} className={inputCls} /></Field>
      <Field label="Burimi"><input name="source" required maxLength={200} defaultValue={k?.source} placeholder="p.sh. Epoka e Re" className={inputCls} /></Field>
      <Field label="Data" hint="VVVV-MM-DD ose VVVV-MM"><input name="date" maxLength={10} defaultValue={k?.date} placeholder="2025-07-09" className={inputCls} /></Field>
      <Field label="Fjalët kyçe" className="md:col-span-2" hint="Të ndara me presje. Asistenti e jep këtë përgjigje kur pyetja përmban një nga këto fjalë (pa ë/ç, mjafton fillimi i fjalës: “rini” gjen “rinia”, “rinisë”)."><input name="keys" defaultValue={k?.keys?.join(", ")} placeholder="rini, te rinj, student" className={inputCls} /></Field>
      <Field label="Statusi">
        <select name="status" defaultValue={k?.status ?? "media"} className={inputCls}>
          <option value="media">Raportuar nga media</option>
          <option value="verifikuar">I verifikuar</option>
        </select>
      </Field>
      <label className="flex items-center gap-2 self-end pb-2 text-sm font-semibold"><input type="checkbox" name="publish" defaultChecked={k ? k.publish : true} className="h-4 w-4" /> Asistenti mund ta përdorë</label>
      <div className="md:col-span-2"><button className={btnCls}>{k ? "Ruaj ndryshimet" : "Shto informacionin"}</button></div>
    </form>
  );
}

export default async function Ask({ searchParams }: { searchParams: Promise<Flash & { q?: string }> }) {
  const sp = await searchParams;
  const kb = (await readContent("knowledge"));
  const test = sp.q?.trim() ? answer(sp.q.slice(0, 600), kb, (await readContent("contact"))) : null;

  return (
    <Shell active="/admin/pyet" title="Pyet · baza e njohurive" intro="Asistenti “Pyetni për Kosovaren” përgjigjet vetëm nga biografia e faqes dhe nga informacionet këtu (pa AI). Çdo informacion ka burim, datë dhe fjalë kyçe." flash={sp}>
      <Card title="Provo asistentin">
        <form className="flex flex-wrap gap-2">
          <label className="sr-only" htmlFor="q">Pyetja</label>
          <input id="q" name="q" defaultValue={sp.q} placeholder="p.sh. Çfarë ka thënë për pagën e deputetit?" className={`${inputCls} min-w-[240px] flex-1`} />
          <button className={btnCls}>Provo</button>
        </form>
        {test && (
          <div className="mt-4 rounded-xl bg-paper p-4 text-sm">
            <p className="whitespace-pre-line">{test.text}</p>
            {test.source && <p className="mt-2 border-t border-line pt-2 text-xs text-mute">{test.source}</p>}
          </div>
        )}
      </Card>

      <Card title="Shto informacion"><KbForm /></Card>

      <Card title={`Informacionet · ${kb.length}`}>
        <ul className="divide-y divide-line">
          {kb.map((k) => (
            <li key={k.id} className="py-4">
              <div className="flex flex-wrap items-start gap-3">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <b>{k.topic}</b>
                    <span className={`rounded-full px-2 py-0.5 text-xs font-bold ${k.status === "verifikuar" ? "bg-brand-800 text-white" : "bg-sky-100 text-brand-800"}`}>{k.status === "verifikuar" ? "i verifikuar" : "media"}</span>
                    {!k.publish && <span className="rounded-full bg-line px-2 py-0.5 text-xs font-bold text-mute">i fshehur nga asistenti</span>}
                  </div>
                  <p className="mt-1 text-sm">{k.text}</p>
                  <p className="mt-1 text-xs text-mute">{k.source}{k.date && ` · ${k.date}`} · fjalë kyçe: {k.keys?.length ? k.keys.join(", ") : "—"}</p>
                </div>
                <form action={deleteKnowledge}><input type="hidden" name="id" value={k.id} /><ConfirmButton message={`Ta fshij "${k.topic}"?`} className={btnGhost}>Fshi</ConfirmButton></form>
              </div>
              <details className="mt-3">
                <summary className="cursor-pointer text-sm font-semibold text-brand-700">Ndrysho</summary>
                <div className="mt-3"><KbForm k={k} /></div>
              </details>
            </li>
          ))}
        </ul>
      </Card>
    </Shell>
  );
}
