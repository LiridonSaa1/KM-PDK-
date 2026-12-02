import type { Metadata } from "next";
import Link from "next/link";
import { readEntries, type Entry, type ReportStatusValue } from "@/lib/store";
import { readContent } from "@/lib/content-store";
import { deleteCase, saveCase, setReportStatus } from "../actions";
import ConfirmButton from "../ConfirmButton";
import { Card, Field, Shell, btnCls, btnGhost, inputCls, type Flash } from "../ui";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Zëri i qytetarëve · Paneli", robots: { index: false } };

const STATUSES: ReportStatusValue[] = ["i ri", "në shqyrtim", "zgjidhur", "refuzuar"];
const BADGE: Record<ReportStatusValue, string> = {
  "i ri": "bg-sky text-brand-800",
  "në shqyrtim": "bg-[#fdf1e7] text-[#9a4708]",
  zgjidhur: "bg-brand-800 text-white",
  refuzuar: "bg-line text-mute",
};
const fmt = (iso: string) => new Date(iso).toLocaleString("sq-AL", { timeZone: "Europe/Belgrade", dateStyle: "medium", timeStyle: "short" });

export default async function Reports({ searchParams }: { searchParams: Promise<Flash & { s?: string }> }) {
  const sp = await searchParams;
  const all = (await readEntries("problem")).reverse();
  const byId = new Map<string, Entry>(all.map((r) => [r.id, r]));
  const stOf = (id: string) => ({ status: ((byId.get(id)?.status || "i ri") as ReportStatusValue), note: byId.get(id)?.note ?? "" });
  const filter = STATUSES.includes(sp.s as ReportStatusValue) ? sp.s : "";
  const rows = filter ? all.filter((r) => stOf(r.id).status === filter) : all;
  const count = (s: string) => all.filter((r) => stOf(r.id).status === s).length;
  const cases = (await readContent("cases")).filter((c) => !c.sample);

  return (
    <Shell active="/admin/raportet" title="Zëri i qytetarëve" intro="Problemet që qytetarët raportojnë nga faqja. Ndryshoni statusin dhe shënoni çfarë është bërë. Më poshtë shtoni rastet e zgjidhura me foto para dhe pas." flash={sp}>
      <nav className="flex flex-wrap gap-2" aria-label="Filtro sipas statusit">
        <Link href="/admin/raportet" className={`rounded-full border px-4 py-2 text-sm font-semibold ${!filter ? "border-brand-800 bg-brand-800 text-white" : "border-line bg-white"}`}>Të gjitha {all.length}</Link>
        {STATUSES.map((s) => (
          <Link key={s} href={`/admin/raportet?s=${encodeURIComponent(s)}`} className={`rounded-full border px-4 py-2 text-sm font-semibold capitalize ${filter === s ? "border-brand-800 bg-brand-800 text-white" : "border-line bg-white"}`}>{s} {count(s)}</Link>
        ))}
        <a href="/admin/export/problem" className="ml-auto rounded-full border border-line bg-white px-4 py-2 text-sm font-semibold">Shkarko CSV</a>
      </nav>

      {rows.length === 0 ? (
        <Card><p className="text-mute">{all.length ? "Asnjë raport me këtë status." : "Ende asnjë raport nga qytetarët."}</p></Card>
      ) : (
        <div className="grid gap-4 xl:grid-cols-2">
          {rows.map((r) => (
            <article key={r.id} className="flex flex-col gap-4 rounded-2xl border border-line bg-white p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <span className={`rounded-full px-3 py-1 text-xs font-bold capitalize ${BADGE[stOf(r.id).status]}`}>{stOf(r.id).status}</span>
                  <h2 className="mt-2 font-display text-lg font-bold">{r.kategoria} · {r.komuna}</h2>
                  <p className="text-sm text-mute">{fmt(r.date)} · #{r.id.slice(0, 6).toUpperCase()}</p>
                </div>
                {r.foto && (
                  <a href={`/admin/uploads/${r.foto}`} target="_blank">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={`/admin/uploads/${r.foto}`} alt="Foto e problemit" className="h-20 w-28 rounded-xl object-cover" />
                  </a>
                )}
              </div>
              <p className="whitespace-pre-line text-sm leading-relaxed">{r.pershkrimi}</p>
              <dl className="grid grid-cols-1 gap-x-6 gap-y-1 text-sm sm:grid-cols-2">
                {r.fshati && <div><dt className="inline text-mute">Vendi: </dt><dd className="inline">{r.fshati}</dd></div>}
                {r.vendndodhja && <div><dt className="inline text-mute">Harta: </dt><dd className="inline"><a href={r.vendndodhja} target="_blank" rel="noopener" className="font-semibold text-brand-700 underline">hap në hartë</a></dd></div>}
                {r.emri && <div><dt className="inline text-mute">Emri: </dt><dd className="inline">{r.emri}</dd></div>}
                {r.telefoni && <div><dt className="inline text-mute">Telefoni: </dt><dd className="inline"><a href={`https://wa.me/${r.telefoni.replace(/\D/g, "")}`} target="_blank" rel="noopener" className="font-semibold text-brand-700 underline">{r.telefoni}</a></dd></div>}
              </dl>
              <form action={setReportStatus} className="mt-auto grid gap-2 border-t border-line pt-4 sm:grid-cols-[160px_1fr_auto] sm:items-end">
                <input type="hidden" name="id" value={r.id} />
                <Field label="Statusi">
                  <select name="status" defaultValue={stOf(r.id).status} className={inputCls}>
                    {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </Field>
                <Field label="Shënim (vetëm për ekipin)">
                  <input name="note" defaultValue={stOf(r.id).note} placeholder="p.sh. U dërgua te komuna më 12.03" className={inputCls} />
                </Field>
                <button className={btnCls}>Ruaj</button>
              </form>
            </article>
          ))}
        </div>
      )}

      <Card title="Problemi → Zgjidhja (rastet në faqe)">
        <p className="mb-4 text-sm text-mute">Rastet shfaqen në faqe vetëm kur kanë foto para dhe pas. Mos përdorni foto me fytyra ose të dhëna personale pa leje.</p>
        <form action={saveCase} encType="multipart/form-data" className="grid gap-3 rounded-xl bg-paper p-4 md:grid-cols-2">
          <Field label="Titulli" className="md:col-span-2"><input name="t" required placeholder="p.sh. Rruga në fshatin Doganaj" className={inputCls} /></Field>
          <Field label="Raportuar më"><input type="date" name="reported" className={inputCls} /></Field>
          <Field label="Zgjidhur më"><input type="date" name="solved" className={inputCls} /></Field>
          <Field label="Foto PARA"><input type="file" name="before" accept="image/jpeg,image/png,image/webp,image/avif" required className={inputCls} /></Field>
          <Field label="Foto PAS"><input type="file" name="after" accept="image/jpeg,image/png,image/webp,image/avif" required className={inputCls} /></Field>
          <div className="md:col-span-2"><button className={btnCls}>Shto rastin</button></div>
        </form>

        {cases.length > 0 && (
          <ul className="mt-5 divide-y divide-line">
            {cases.map((c) => (
              <li key={c.id} className="py-4">
                <div className="flex flex-wrap items-center gap-4">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={c.before} alt="Para" className="h-16 w-24 rounded-lg object-cover" />
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={c.after} alt="Pas" className="h-16 w-24 rounded-lg object-cover" />
                  <div className="min-w-[12rem] flex-1"><b className="block">{c.t}</b><span className="text-sm text-mute">{c.reported || "—"} → {c.solved || "—"}</span></div>
                  <form action={deleteCase}><input type="hidden" name="id" value={c.id} /><ConfirmButton message={`Ta fshij rastin "${c.t}"?`} className={btnGhost}>Fshi</ConfirmButton></form>
                </div>
                <details className="mt-3">
                  <summary className="cursor-pointer text-sm font-semibold text-brand-700">Ndrysho</summary>
                  <form action={saveCase} encType="multipart/form-data" className="mt-3 grid gap-3 md:grid-cols-2">
                    <input type="hidden" name="id" value={c.id} />
                    <Field label="Titulli" className="md:col-span-2"><input name="t" required defaultValue={c.t} className={inputCls} /></Field>
                    <Field label="Raportuar më"><input type="date" name="reported" defaultValue={c.reported} className={inputCls} /></Field>
                    <Field label="Zgjidhur më"><input type="date" name="solved" defaultValue={c.solved} className={inputCls} /></Field>
                    <Field label="Zëvendëso foton PARA" hint="Lëreni bosh për ta mbajtur"><input type="file" name="before" accept="image/jpeg,image/png,image/webp,image/avif" className={inputCls} /></Field>
                    <Field label="Zëvendëso foton PAS" hint="Lëreni bosh për ta mbajtur"><input type="file" name="after" accept="image/jpeg,image/png,image/webp,image/avif" className={inputCls} /></Field>
                    <div className="md:col-span-2"><button className={btnCls}>Ruaj ndryshimet</button></div>
                  </form>
                </details>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </Shell>
  );
}
