"use client";
import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

export function Reveal({ children, delay = 0, y = 28, className, as = "div" }: { children: ReactNode; delay?: number; y?: number; className?: string; as?: "div" | "li" | "article" }) {
  const reduce = useReducedMotion();
  const M = motion[as];
  return (
    <M
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.8, delay, ease: [0.2, 0.8, 0.2, 1] }}
    >
      {children}
    </M>
  );
}

/** skyAccent: theksi i titullit me #87CEEB dhe etiketa me #155a84 (vetëm ku kërkohet) */
export function SectionHead({ n, eyebrow, title, accent, lead, dark, center, skyAccent }: { n: string; eyebrow: string; title: string; accent?: string; lead?: string; dark?: boolean; center?: boolean; skyAccent?: boolean }) {
  return (
    <Reveal className={`mb-12 md:mb-16 ${center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}`}>
      <div className={`mb-5 flex items-center gap-3 font-display text-[0.72rem] font-bold uppercase tracking-[0.22em] ${center ? "justify-center" : ""} ${dark ? "text-sky" : skyAccent ? "text-brand-800" : "text-brand-700"}`}>
        <span className={`tabular-nums ${dark ? "text-white/40" : "text-ink/30"}`}>{n}</span>
        <span className={`h-px w-8 ${dark || skyAccent ? "bg-sky/60" : "bg-brand/60"}`} />
        {eyebrow}
      </div>
      <h2 className={`font-display text-[clamp(2rem,4.6vw,3.4rem)] font-extrabold leading-[1.05] tracking-tight ${dark ? "text-white" : "text-ink"}`}>
        {title} {accent && <span className={dark || skyAccent ? "text-sky" : "text-brand"}>{accent}</span>}
      </h2>
      {lead && <p className={`mt-5 text-lg leading-relaxed ${dark ? "text-white/65" : "text-mute"} ${center ? "mx-auto max-w-2xl" : "max-w-2xl"}`}>{lead}</p>}
    </Reveal>
  );
}

export function Sample({ on }: { on?: boolean }) {
  if (!on) return null;
  return <span className="pointer-events-none absolute right-3 top-3 z-10 rounded-md bg-amber-100 px-2 py-0.5 font-display text-[0.6rem] font-extrabold tracking-[0.14em] text-amber-800 ring-1 ring-amber-300">SHEMBULL</span>;
}

/** Vendmbajtës elegant kur ende nuk ka foto */
export function PhotoSlot({ label, dark, className = "" }: { label: string; dark?: boolean; className?: string }) {
  return (
    <div className={`absolute inset-0 flex items-end p-4 ${dark ? "bg-[radial-gradient(120%_90%_at_30%_10%,#2e96d2_0%,#0f3656_55%,#0a2238_100%)]" : "bg-[radial-gradient(120%_90%_at_30%_10%,#e4f4fb_0%,#bfe3f3_60%,#87ceeb_100%)]"} ${className}`}>
      <span className={`rounded-full px-3 py-1 text-[0.7rem] font-semibold backdrop-blur ${dark ? "bg-white/10 text-white/80" : "bg-white/60 text-navy/70"}`}>{label}</span>
    </div>
  );
}

export function Social({ kind, className = "h-4 w-4" }: { kind: "facebook" | "instagram" | "tiktok" | "whatsapp"; className?: string }) {
  const d = {
    facebook: "M14 8h3V4h-3c-2.8 0-4.5 1.8-4.5 4.5V11H7v4h2.5v9h4v-9H17l.6-4h-4.1V8.8c0-.5.3-.8.8-.8z",
    instagram: "M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3zm5 3.5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9zm0 2a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM17.3 5.5a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4z",
    tiktok: "M16.6 2c.4 2.6 2 4.3 4.4 4.5v3.4c-1.6 0-3.1-.5-4.4-1.3v6.9A6.5 6.5 0 1 1 10.1 9v3.5a3 3 0 1 0 3 3V2z",
    whatsapp: "M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.6 0-3.1-.4-4.4-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8.9c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.4-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.7.3-.2.3-.9.9-.9 2.1s.9 2.5 1.1 2.7c.1.2 1.8 2.8 4.4 3.9 1.6.7 2.3.7 3.1.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2l-.5-.3z",
  }[kind];
  return <svg viewBox="0 0 24 24" aria-hidden className={className} fill="currentColor"><path d={d} /></svg>;
}
