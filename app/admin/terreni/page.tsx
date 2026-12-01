import type { Metadata } from "next";
import { readContent } from "@/lib/content-store";
import { addPhoto, deletePhoto, movePhoto, updatePhoto } from "../actions";
import ConfirmButton from "../ConfirmButton";
import { Card, Field, Shell, btnCls, btnGhost, inputCls, type Flash } from "../ui";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Në terren · Paneli", robots: { index: false } };

export default async function Gallery({ searchParams }: { searchParams: Promise<Flash> }) {
  const flash = await searchParams;
  const photos = (await readContent("gallery"));
  const real = photos.filter((p) => p.src);

  return (
    <Shell active="/admin/terreni" title="Në terren" intro="Fotot e galerisë “Me njerëzit, çdo ditë”. Fotot shfaqen në faqe me këtë renditje; të parat dalin më të mëdha." flash={flash}>
      <Card title="Shto foto">
        <form action={addPhoto} encType="multipart/form-data" className="grid gap-3 md:grid-cols-[1fr_1fr_auto] md:items-end">
          <Field label="Foto" hint="JPG, PNG, WEBP · deri në 10 MB"><input type="file" name="photo" required accept="image/jpeg,image/png,image/webp,image/avif" className={inputCls} /></Field>
          <Field label="Përshkrimi"><input name="cap" maxLength={120} placeholder="p.sh. Takim me banorët në Kaçanik" className={inputCls} /></Field>
          <button className={btnCls}>Ngarko</button>
        </form>
      </Card>

      <Card title={`Fotot në faqe · ${real.length}`}>
        {real.length === 0 ? (
          <p className="text-sm text-mute">Ende asnjë foto. Faqja tani shfaq {photos.length} vende bosh me përshkrime; ato largohen sapo të ngarkoni foton e parë.</p>
        ) : (
          <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {real.map((p, i) => (
              <li key={p.id} className="overflow-hidden rounded-xl border border-line">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.src} alt={p.cap} className="aspect-[4/3] w-full object-cover" />
                <div className="space-y-2 p-3">
                  <form action={updatePhoto} className="flex gap-2">
                    <input type="hidden" name="id" value={p.id} />
                    <label className="sr-only" htmlFor={`cap-${p.id}`}>Përshkrimi</label>
                    <input id={`cap-${p.id}`} name="cap" defaultValue={p.cap} maxLength={120} className={inputCls} />
                    <button className={btnGhost}>Ruaj</button>
                  </form>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-mute">#{i + 1}</span>
                    <form action={movePhoto}><input type="hidden" name="id" value={p.id} /><input type="hidden" name="dir" value="up" /><button disabled={i === 0} aria-label="Lëviz para" className={`${btnGhost} disabled:opacity-40`}>↑</button></form>
                    <form action={movePhoto}><input type="hidden" name="id" value={p.id} /><input type="hidden" name="dir" value="down" /><button disabled={i === real.length - 1} aria-label="Lëviz pas" className={`${btnGhost} disabled:opacity-40`}>↓</button></form>
                    <form action={deletePhoto} className="ml-auto"><input type="hidden" name="id" value={p.id} /><ConfirmButton message="Ta fshij këtë foto?" className={btnGhost}>Fshi</ConfirmButton></form>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </Shell>
  );
}
