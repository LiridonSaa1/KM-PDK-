import type { Metadata } from "next";
import Link from "next/link";
import { countEntries } from "@/lib/store";
import { readContent } from "@/lib/content-store";
import { Shell } from "./ui";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Paneli", robots: { index: false } };

export default async function Admin() {
  // Të gjitha kërkesat njëkohësisht; për formularët merret vetëm numri, jo rreshtat
  const [reports, fresh, security, messages, volunteers, gallery, news, kb, program, values] = await Promise.all([
    countEntries("problem"), countEntries("problem", "i ri"), countEntries("security"), countEntries("contact"), countEntries("volunteer"),
    readContent("gallery"), readContent("news"), readContent("knowledge"), readContent("program"), readContent("values"),
  ]);

  const inbox = [
    { href: "/admin/raportet", title: "Zëri i qytetarëve", big: fresh, small: `raporte të reja · ${reports} gjithsej`, hot: fresh > 0 },
    { href: "/admin/siguria", title: "Siguria publike", big: security, small: "kërkesa nga FSK, Policia, zjarrfikësit" },
    { href: "/admin/kontakti", title: "Kontakti", big: messages, small: "mesazhe nga formulari" },
  ];
  const content = [
    { href: "/admin/permua", title: "Për mua", small: "Titulli dhe rrugëtimi në vite" },
    { href: "/admin/vlerat", title: "Vlerat", small: `${values.length} vlera` },
    { href: "/admin/profili", title: "Profili profesional", small: "Përvoja dhe arsimi" },
    { href: "/admin/programi", title: "Programi im", small: `${program.length} fusha strategjike` },
    { href: "/admin/terreni", title: "Në terren", small: `${gallery.filter((g) => g.src).length} foto në galeri` },
    { href: "/admin/pyet", title: "Pyet", small: `${kb.filter((k) => k.publish).length} informacione për asistentin` },
    { href: "/admin/lajmet", title: "Lajmet", small: `${news.filter((n) => !n.sample).length} lajme të publikuara` },
  ];

  return (
    <Shell title="Përmbledhje" intro="Çka ka të re dhe ku të shkoni. Ndryshimet që ruani këtu shfaqen menjëherë në faqe." wide>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {inbox.map((t) => (
          <Link key={t.href} href={t.href} className={`group rounded-2xl border bg-white p-6 transition hover:shadow-[0_20px_40px_-24px_rgba(10,34,56,0.35)] ${t.hot ? "border-brand-800" : "border-line"}`}>
            <span className="text-sm font-semibold text-mute">{t.title}</span>
            <b className="mt-2 block font-display text-4xl font-extrabold text-brand-800">{t.big}</b>
            <span className="text-sm text-mute">{t.small}</span>
          </Link>
        ))}
      </div>

      <h2 className="pt-2 font-display text-lg font-bold text-ink">Përmbajtja e faqes</h2>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
        {content.map((t) => (
          <Link key={t.href} href={t.href} className="group rounded-2xl border border-line bg-white p-5 transition hover:border-brand-800/40">
            <b className="block text-ink">{t.title}</b>
            <span className="text-sm text-mute">{t.small}</span>
            <span className="mt-3 block text-sm font-semibold text-brand-700 group-hover:underline">Ndrysho →</span>
          </Link>
        ))}
      </div>

      {volunteers > 0 && (
        <p className="text-sm text-mute">
          Formulari i vullnetarëve është i fshehur në faqe, por ka {volunteers} regjistrime të vjetra:{" "}
          <a href="/admin/export/volunteer" className="font-semibold text-brand-700 underline">shkarko CSV</a>.
        </p>
      )}
    </Shell>
  );
}
