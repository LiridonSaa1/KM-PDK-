import type { ReactNode } from "react";
export { btnCls, btnGhost, inputCls } from "./styles";

/* Pjesët e përbashkëta të panelit. Menyja anësore është te layout.tsx / Sidebar.tsx. */

/** Titulli, hyrja dhe mesazhi i faqes. `active` mbetet për përputhje me faqet ekzistuese. */
export function Shell({ title, intro, flash, children, wide }: { active?: string; title: string; intro?: string; flash?: { ok?: string; err?: string }; children: ReactNode; wide?: boolean }) {
  return (
    <main className={`mx-auto w-full space-y-6 px-4 py-8 md:px-8 ${wide ? "max-w-6xl" : "max-w-5xl"}`}>
      <div>
        <h1 className="font-display text-2xl font-extrabold text-brand-800">{title}</h1>
        {intro && <p className="mt-1 max-w-3xl text-sm text-mute">{intro}</p>}
      </div>
      {flash?.ok && <p role="status" className="rounded-xl bg-sky-100 px-4 py-3 text-sm font-semibold text-brand-800">✓ {flash.ok}</p>}
      {flash?.err && <p role="alert" className="rounded-xl border-2 border-[#e5a3a3] bg-white px-4 py-3 text-sm font-semibold text-[#9b1c1c]">{flash.err}</p>}
      {children}
    </main>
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
