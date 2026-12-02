import Link from "next/link";
import Image from "next/image";
import type { ReactNode } from "react";

/* Pjesët e përbashkëta të panelit admin */

const NAV = [
  { href: "/admin", label: "Përmbledhje" },
  { href: "/admin/raportet", label: "Zëri i qytetarëve" },
  { href: "/admin/siguria", label: "Siguria publike" },
  { href: "/admin/terreni", label: "Në terren" },
  { href: "/admin/pyet", label: "Pyet" },
  { href: "/admin/lajmet", label: "Lajmet" },
  { href: "/admin/kontakti", label: "Kontakti" },
];

export const inputCls = "w-full rounded-xl border border-line bg-white px-3.5 py-2.5 text-sm text-ink outline-none transition focus:border-brand focus:ring-4 focus:ring-brand/15";
export const btnCls = "inline-flex min-h-10 items-center justify-center gap-2 rounded-xl bg-brand-800 px-4 text-sm font-semibold text-white transition hover:brightness-110";
export const btnGhost = "inline-flex min-h-10 items-center justify-center gap-2 rounded-xl border border-line bg-white px-3 text-sm font-semibold text-ink transition hover:bg-sky-50";

export function Shell({ active, title, intro, flash, children }: { active: string; title: string; intro?: string; flash?: { ok?: string; err?: string }; children: ReactNode }) {
  return (
    <div className="min-h-screen bg-paper">
      <header className="sticky top-0 z-20 border-b border-line bg-white">
        <div className="container-x flex min-h-16 flex-wrap items-center justify-between gap-3 py-2">
          <Link href="/admin" className="flex items-center gap-3">
            <Image src="/img/logo.webp" alt="Kosovare Murseli" width={2000} height={667} className="h-10 w-auto" />
            <b className="hidden font-display text-sm text-brand-800 sm:block">Paneli</b>
          </Link>
          <Link href="/" target="_blank" className="text-sm font-semibold text-brand-700 hover:underline">Shiko faqen →</Link>
        </div>
        <nav aria-label="Seksionet e panelit" className="container-x -mb-px flex gap-1 overflow-x-auto">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} aria-current={n.href === active ? "page" : undefined} className={`whitespace-nowrap border-b-2 px-3 py-3 text-sm font-semibold transition ${n.href === active ? "border-brand-800 text-brand-800" : "border-transparent text-mute hover:text-ink"}`}>
              {n.label}
            </Link>
          ))}
        </nav>
      </header>
      <main className="container-x space-y-6 py-8">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-brand-800">{title}</h1>
          {intro && <p className="mt-1 max-w-3xl text-sm text-mute">{intro}</p>}
        </div>
        {flash?.ok && <p role="status" className="rounded-xl bg-sky-100 px-4 py-3 text-sm font-semibold text-brand-800">✓ {flash.ok}</p>}
        {flash?.err && <p role="alert" className="rounded-xl border-2 border-[#e5a3a3] bg-white px-4 py-3 text-sm font-semibold text-[#9b1c1c]">{flash.err}</p>}
        {children}
      </main>
    </div>
  );
}

export function Card({ title, aside, children }: { title?: string; aside?: ReactNode; children: ReactNode }) {
  return (
    <section className="rounded-2xl border border-line bg-white p-5 md:p-6">
      {(title || aside) && (
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          {title && <h2 className="font-display text-lg font-bold text-ink">{title}</h2>}
          {aside}
        </div>
      )}
      {children}
    </section>
  );
}

export function Field({ label, children, hint, className = "" }: { label: string; children: ReactNode; hint?: string; className?: string }) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-mute">{label}</span>
      {children}
      {hint && <span className="mt-1 block text-xs text-mute">{hint}</span>}
    </label>
  );
}

export type Flash = { ok?: string; err?: string };
