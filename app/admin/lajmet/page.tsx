import type { Metadata } from "next";
import { readContent, type NewsItem } from "@/lib/content-store";
import { deleteNews, moveNews, saveNews } from "../actions";
import ConfirmButton from "../ConfirmButton";
import { Card, Field, Shell, btnCls, btnGhost, inputCls, type Flash } from "../ui";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Lajmet · Paneli", robots: { index: false } };

const CATS = ["Terren", "Kuvend", "Rinia", "Komuniteti", "Media", "Deklaratë"];

function NewsForm({ n }: { n?: NewsItem }) {
  return (
    <form action={saveNews} encType="multipart/form-data" className="grid gap-3 md:grid-cols-2">
      {n && <input type="hidden" name="id" value={n.id} />}
      <Field label="Titulli" className="md:col-span-2"><input name="t" required maxLength={200} defaultValue={n?.t} className={inputCls} /></Field>
      <Field label="Përmbledhja" className="md:col-span-2"><textarea name="d" rows={3} maxLength={600} defaultValue={n?.d} className={inputCls} /></Field>
      <Field label="Kategoria">
        <input name="cat" list="news-cats" maxLength={40} defaultValue={n?.cat ?? "Terren"} className={inputCls} />
      </Field>
      <Field label="Data" hint="p.sh. 12.03.2026"><input name="date" maxLength={20} defaultValue={n?.date} className={inputCls} /></Field>
      <Field label="Lidhja (opsionale)" hint="Postimi në Facebook ose artikulli, me https://"><input name="link" type="url" defaultValue={n?.link === "#" ? "" : n?.link} placeholder="https://" className={inputCls} /></Field>
      <Field label={n?.img ? "Zëvendëso foton" : "Foto (opsionale)"}><input type="file" name="img" accept="image/jpeg,image/png,image/webp,image/avif" className={inputCls} /></Field>
      {n?.img && <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="removeImg" className="h-4 w-4" /> Hiq foton</label>}
      <div className="md:col-span-2"><button className={btnCls}>{n ? "Ruaj ndryshimet" : "Publiko lajmin"}</button></div>
    </form>
  );
}

export default async function News({ searchParams }: { searchParams: Promise<Flash> }) {
  const flash = await searchParams;
  const news = (await readContent("news"));

  return (
    <Shell active="/admin/lajmet" title="Lajmet" intro="Lajmet dhe aktivitetet në faqe. I pari në listë del i madh në krye të seksionit." flash={flash}>
      <datalist id="news-cats">{CATS.map((c) => <option key={c} value={c} />)}</datalist>
      <Card title="Lajm i ri"><NewsForm /></Card>

      <Card title={`Lajmet në faqe · ${news.length}`}>
        {news.length === 0 ? (
          <p className="text-sm text-mute">Ende asnjë lajm.</p>
        ) : (
          <ul className="divide-y divide-line">
            {news.map((n, i) => (
              <li key={n.id} className="py-4">
                <div className="flex flex-wrap items-start gap-4">
                  {n.img ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={n.img} alt="" className="h-16 w-24 rounded-lg object-cover" />
                  ) : <span className="grid h-16 w-24 place-items-center rounded-lg bg-sky-50 text-xs text-mute">pa foto</span>}
                  <div className="min-w-[12rem] flex-1">
                    <span className="text-xs font-bold uppercase tracking-wider text-brand-700">{n.cat} · {n.date}{n.sample && <span className="ml-2 rounded bg-[#fdf1e7] px-1.5 py-0.5 text-[#9a4708]">SHEMBULL</span>}</span>
                    <b className="block">{n.t}</b>
                    <span className="line-clamp-2 text-sm text-mute">{n.d}</span>
                  </div>
                  <div className="flex w-full items-center justify-end gap-2 sm:w-auto">
                    <form action={moveNews}><input type="hidden" name="id" value={n.id} /><input type="hidden" name="dir" value="up" /><button disabled={i === 0} aria-label="Lëviz lart" className={`${btnGhost} disabled:opacity-40`}>↑</button></form>
                    <form action={moveNews}><input type="hidden" name="id" value={n.id} /><input type="hidden" name="dir" value="down" /><button disabled={i === news.length - 1} aria-label="Lëviz poshtë" className={`${btnGhost} disabled:opacity-40`}>↓</button></form>
                    <form action={deleteNews}><input type="hidden" name="id" value={n.id} /><ConfirmButton message={`Ta fshij lajmin "${n.t}"?`} className={btnGhost}>Fshi</ConfirmButton></form>
                  </div>
                </div>
                <details className="mt-3">
                  <summary className="cursor-pointer text-sm font-semibold text-brand-700">Ndrysho</summary>
                  <div className="mt-3"><NewsForm n={n} /></div>
                </details>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </Shell>
  );
}
