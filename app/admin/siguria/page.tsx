import type { Metadata } from "next";
import { readEntries } from "@/lib/store";
import { defaultContent, readContent } from "@/lib/content-store";
import SectionEditor from "../SectionEditor";
import { waNumber } from "@/lib/email-templates";
import { Card, Shell } from "../ui";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Siguria publike · Paneli", robots: { index: false } };

const fmt = (iso: string) => new Date(iso).toLocaleString("sq-AL", { timeZone: "Europe/Belgrade", dateStyle: "medium", timeStyle: "short" });

export default async function SecurityAdmin() {
  const [entries, content] = await Promise.all([readEntries("security"), readContent("security")]);
  const requests = entries.reverse();

  return (
    <Shell active="/admin/siguria" title="Siguria publike" intro="Kërkesat nga pjesëtarët e FSK-së, Policisë, zjarrfikësit dhe familjarët e tyre. Janë konfidenciale: mos i përcillni pa pëlqimin e dërguesit.">
      <Card title={`Kërkesat · ${requests.length}`} aside={<span className="flex flex-wrap gap-4"><a href="/admin/email/security" target="_blank" rel="noopener" className="text-sm font-semibold text-brand-700 hover:underline">Si duket emaili</a><a href="/admin/export/security" className="text-sm font-semibold text-brand-700 hover:underline">Shkarko CSV</a></span>}>
        {requests.length === 0 ? (
          <p className="text-sm text-mute">Ende asnjë kërkesë.</p>
        ) : (
          <ul className="divide-y divide-line">
            {requests.map((r) => {
              const wa = waNumber(r.telefoni);
              return (
                <li key={r.id} className="py-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-sky-100 px-2.5 py-0.5 text-xs font-bold text-brand-800">{r.sherbimi}</span>
                      <b>{r.lloji}</b>
                      <span className="text-xs text-mute">#{r.id.slice(0, 6).toUpperCase()}</span>
                    </span>
                    <span className="text-xs text-mute">{fmt(r.date)}</span>
                  </div>
                  <p className="mt-2 whitespace-pre-line text-sm">{r.kerkesa}</p>
                  <p className="mt-2 text-sm text-mute">
                    {r.emri || "Pa emër"}
                    {r.telefoni && <> · <a href={wa ? `https://wa.me/${wa}` : `tel:${r.telefoni}`} target="_blank" rel="noopener" className="font-semibold text-brand-700 underline">{r.telefoni}</a></>}
                    {[r.komuna, r.njesia].filter(Boolean).map((x) => ` · ${x}`)}
                  </p>
                </li>
              );
            })}
          </ul>
        )}
      </Card>

      <div className="flex flex-wrap items-baseline justify-between gap-2 pt-4">
        <h2 className="font-display text-xl font-bold text-navy">Teksti i seksionit</h2>
        <a href="/#siguria" target="_blank" rel="noopener" className="text-sm font-semibold text-brand-700 hover:underline">Shiko seksionin në faqe →</a>
      </div>
      <SectionEditor section="security" initial={content} defaults={defaultContent("security")} />
    </Shell>
  );
}
