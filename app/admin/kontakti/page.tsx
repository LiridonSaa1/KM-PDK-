import type { Metadata } from "next";
import { readEntries } from "@/lib/store";
import { readContent } from "@/lib/content-store";
import { saveContact } from "../actions";
import { Card, Field, Shell, btnCls, inputCls, type Flash } from "../ui";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Kontakti · Paneli", robots: { index: false } };

const fmt = (iso: string) => new Date(iso).toLocaleString("sq-AL", { timeZone: "Europe/Belgrade", dateStyle: "medium", timeStyle: "short" });

export default async function ContactAdmin({ searchParams }: { searchParams: Promise<Flash> }) {
  const flash = await searchParams;
  const c = (await readContent("contact"));
  const messages = (await readEntries("contact")).reverse();

  return (
    <Shell active="/admin/kontakti" title="Kontakti" intro="Mesazhet nga formulari “Na kontaktoni” dhe të dhënat e kontaktit që shfaqen në gjithë faqen." flash={flash}>
      <Card title={`Mesazhet · ${messages.length}`} aside={<a href="/admin/export/contact" className="text-sm font-semibold text-brand-700 hover:underline">Shkarko CSV</a>}>
        {messages.length === 0 ? (
          <p className="text-sm text-mute">Ende asnjë mesazh.</p>
        ) : (
          <ul className="divide-y divide-line">
            {messages.map((m) => (
              <li key={m.id} className="py-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <b>{m.emri}</b>
                  <span className="text-xs text-mute">{fmt(m.date)}</span>
                </div>
                <p className="mt-1 text-sm text-mute">
                  {m.email && <a href={`mailto:${m.email}`} className="font-semibold text-brand-700 underline">{m.email}</a>}
                  {m.telefoni && <> · <a href={`https://wa.me/${m.telefoni.replace(/\D/g, "")}`} target="_blank" rel="noopener" className="font-semibold text-brand-700 underline">{m.telefoni}</a></>}
                  {[m.profesioni, m.komuna, m.fshati].filter(Boolean).map((x) => ` · ${x}`)}
                </p>
                <p className="mt-2 whitespace-pre-line text-sm">{m.mesazhi}</p>
              </li>
            ))}
          </ul>
        )}
      </Card>

      <Card title="Të dhënat e kontaktit në faqe">
        <form action={saveContact} className="grid gap-3 md:grid-cols-2">
          <Field label="Telefoni (si shfaqet)"><input name="phone" defaultValue={c.phone} placeholder="+383 45 876 590" className={inputCls} /></Field>
          <Field label="Email" hint="Shfaqet në faqe dhe këtu vijnë njoftimet e formularëve: Kontakti, Zëri i qytetarëve, Siguria publike."><input name="email" type="email" defaultValue={c.email} className={inputCls} /></Field>
          <Field label="WhatsApp" hint="Vetëm numra, me prefiksin 383"><input name="whatsapp" defaultValue={c.whatsapp} placeholder="38345876590" className={inputCls} /></Field>
          <Field label="Viber" hint="Vetëm numra, me prefiksin 383"><input name="viber" defaultValue={c.viber} placeholder="38345876590" className={inputCls} /></Field>
          <Field label="Ditë e hapur"><input name="hours" defaultValue={c.hours} className={inputCls} /></Field>
          <Field label="Adresa e zyrës" hint="Bosh = nuk shfaqet"><input name="address" defaultValue={c.address} className={inputCls} /></Field>
          <Field label="Facebook"><input name="facebook" type="url" defaultValue={c.facebook} placeholder="https://" className={inputCls} /></Field>
          <Field label="Instagram"><input name="instagram" type="url" defaultValue={c.instagram} placeholder="https://" className={inputCls} /></Field>
          <Field label="TikTok"><input name="tiktok" type="url" defaultValue={c.tiktok} placeholder="https://" className={inputCls} /></Field>
          <div className="md:col-span-2"><button className={btnCls}>Ruaj kontaktin</button></div>
        </form>
      </Card>
    </Shell>
  );
}
