import type { Metadata } from "next";
import Link from "next/link";
import { readEntries } from "@/lib/store";
import { readContent } from "@/lib/content-store";
import { Shell } from "./ui";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Paneli · Kosovare Murseli", robots: { index: false } };

export default async function Admin() {
  const reports = (await readEntries("problem"));
  const fresh = reports.filter((r) => (r.status || "i ri") === "i ri").length;
  const messages = (await readEntries("contact"));
  const security = (await readEntries("security").catch(() => []));
  const volunteers = (await readEntries("volunteer"));
  const photos = (await readContent("gallery")).filter((g) => g.src).length;
  const news = (await readContent("news")).filter((n) => !n.sample).length;
  const kb = (await readContent("knowledge"));

  const tiles = [
    { href: "/admin/raportet", title: "Zëri i qytetarëve", big: fresh, small: `raporte të reja · ${reports.length} gjithsej`, hot: fresh > 0 },
    { href: "/admin/siguria", title: "Siguria publike", big: security.length, small: "kërkesa nga FSK, Policia, zjarrfikësit" },
    { href: "/admin/kontakti", title: "Kontakti", big: messages.length, small: "mesazhe nga formulari" },
    { href: "/admin/terreni", title: "Në terren", big: photos, small: "foto në galeri" },
    { href: "/admin/lajmet", title: "Lajmet", big: news, small: "lajme të publikuara" },
    { href: "/admin/pyet", title: "Pyet", big: kb.filter((k) => k.publish).length, small: `informacione për asistentin · ${kb.length} gjithsej` },
  ];

  return (
    <Shell active="/admin" title="Përmbledhje" intro="Çka ka të re dhe ku të shkoni. Ndryshimet që ruani këtu shfaqen menjëherë në faqe.">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {tiles.map((t) => (
          <Link key={t.href} href={t.href} className={`group rounded-2xl border bg-white p-6 transition hover:shadow-[0_20px_40px_-24px_rgba(10,34,56,0.35)] ${t.hot ? "border-brand-800" : "border-line"}`}>
            <span className="text-sm font-semibold text-mute">{t.title}</span>
            <b className="mt-2 block font-display text-4xl font-extrabold text-brand-800">{t.big}</b>
            <span className="text-sm text-mute">{t.small}</span>
            <span className="mt-4 block text-sm font-semibold text-brand-700 group-hover:underline">Hap →</span>
          </Link>
        ))}
      </div>
      {volunteers.length > 0 && (
        <p className="text-sm text-mute">
          Formulari i vullnetarëve është i fshehur në faqe, por ka {volunteers.length} regjistrime të vjetra:{" "}
          <a href="/admin/export/volunteer" className="font-semibold text-brand-700 underline">shkarko CSV</a>.
        </p>
      )}
    </Shell>
  );
}
