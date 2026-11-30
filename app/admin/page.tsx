import type { Metadata } from "next";
import Link from "next/link";
import { FORMS, pollResult, readEntries, type FormType } from "@/lib/store";
import { poll } from "@/content/site";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Paneli · Kosovare Murseli", robots: { index: false } };

export default async function Admin({ searchParams }: { searchParams: Promise<{ t?: string }> }) {
  const { t } = await searchParams;
  const tab: FormType = t && t in FORMS ? (t as FormType) : "problem";
  const cfg = FORMS[tab];
  const rows = readEntries(tab).reverse();
  const pr = pollResult();
  const den = Math.max(1, pr.total);

  return (
    <div className="min-h-screen bg-paper">
      <header className="bg-navy text-white">
        <div className="container-x flex h-16 items-center justify-between">
          <b className="font-display tracking-wide">Paneli · Kosovare Murseli</b>
          <Link href="/" className="text-sky hover:underline" target="_blank">Shiko faqen →</Link>
        </div>
      </header>
      <main className="container-x space-y-6 py-8">
        <section className="rounded-2xl border border-line bg-white p-6">
          <h2 className="font-display text-lg font-bold">Sondazhi · {pr.total} vota</h2>
          <p className="mb-4 text-sm text-mute">{poll.question}</p>
          <div className="space-y-2">
            {poll.options.map((o, i) => {
              const pct = Math.round((pr.counts[i] / den) * 100);
              return (
                <div key={o} className="relative overflow-hidden rounded-lg bg-sky-50 px-4 py-2.5">
                  <div className="absolute inset-y-0 left-0 bg-sky/60" style={{ width: `${pct}%` }} />
                  <div className="relative flex justify-between text-sm"><b>{o}</b><span>{pr.counts[i]} ({pct}%)</span></div>
                </div>
              );
            })}
          </div>
        </section>

        <nav className="flex flex-wrap gap-2">
          {(Object.keys(FORMS) as FormType[]).map((k) => (
            <Link key={k} href={`?t=${k}`} className={`rounded-full border px-4 py-2 text-sm font-semibold ${k === tab ? "border-brand bg-brand text-white" : "border-line bg-white"}`}>
              {FORMS[k].label} <span className="opacity-70">{readEntries(k).length}</span>
            </Link>
          ))}
        </nav>

        <section className="overflow-x-auto rounded-2xl border border-line bg-white p-6">
          <a href={`/admin/export/${tab}`} className="mb-4 inline-block rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-white hover:bg-brand-600">Shkarko Excel (CSV)</a>
          {rows.length === 0 ? (
            <p className="text-mute">Ende asnjë dërgim.</p>
          ) : (
            <table className="w-full min-w-[820px] text-left text-sm">
              <thead>
                <tr className="border-b border-line text-xs uppercase tracking-wider text-mute">
                  <th className="p-3">Data</th>
                  {cfg.fields.map((f) => <th key={f} className="p-3">{f}</th>)}
                  <th className="p-3">Foto</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.id} className="border-b border-line/70 align-top">
                    <td className="whitespace-nowrap p-3">{new Date(r.date).toLocaleString("sq-AL", { timeZone: "Europe/Belgrade" })}</td>
                    {cfg.fields.map((f) => (
                      <td key={f} className="p-3">
                        {f === "telefoni" && r[f] ? <a className="text-brand-700 underline" href={`https://wa.me/${r[f].replace(/\D/g, "")}`} target="_blank">{r[f]}</a> : r[f]}
                      </td>
                    ))}
                    <td className="p-3">
                      {r.foto && (
                        <a href={`/admin/uploads/${r.foto}`} target="_blank">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={`/admin/uploads/${r.foto}`} alt="Foto e problemit" className="h-16 w-24 rounded-md object-cover" />
                        </a>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </section>
      </main>
    </div>
  );
}
