"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Check, Clock, MapPin, X } from "lucide-react";
import { contact, events, gallery, news, poll, sections } from "@/content/site";
import { PhotoSlot, Reveal, Sample, SectionHead } from "./ui";

const MONTHS = ["JAN", "SHK", "MAR", "PRI", "MAJ", "QER", "KOR", "GUS", "SHT", "TET", "NËN", "DHJ"];
const DAYS = ["E diel", "E hënë", "E martë", "E mërkurë", "E enjte", "E premte", "E shtunë"];

/* ---------------- Takimet + Sondazhi ---------------- */
function Events() {
  const [list, setList] = useState(events);
  useEffect(() => {
    const today = new Date(); today.setHours(0, 0, 0, 0);
    setList(events.filter((e) => new Date(e.date + "T00:00") >= today).sort((a, b) => a.date.localeCompare(b.date)));
  }, []);
  return (
    <div>
      <SectionHead n="07" eyebrow="Kalendari" title="Ku jam" accent="këtë javë." lead="Takime në fshatra dhe ditë të hapura në zyrë. Ejani pa termin." />
      <div className="-mt-4 space-y-3">
        {list.length === 0 && <p className="text-mute">Takimet e radhës do të publikohen së shpejti.</p>}
        {list.map((e, i) => {
          const d = new Date(e.date + "T00:00");
          return (
            <Reveal key={e.date + e.place} delay={i * 0.07} className="group relative flex items-center gap-5 rounded-2xl border border-line bg-white p-4 pr-5 transition hover:border-brand/50 hover:shadow-lg">
              <Sample on={e.sample} />
              <div className="w-[68px] shrink-0 overflow-hidden rounded-xl text-center shadow-md ring-1 ring-line">
                <span className="block bg-brand py-1 font-display text-[0.62rem] font-extrabold tracking-[0.14em] text-white">{MONTHS[d.getMonth()]}</span>
                <b className="block bg-white py-1.5 font-display text-2xl font-black text-navy">{d.getDate()}</b>
              </div>
              <div className="min-w-0 flex-1">
                <b className="flex items-center gap-1.5 font-display"><MapPin className="h-4 w-4 text-brand" />{e.place}</b>
                <p className="mt-0.5 truncate text-sm text-mute">{e.desc}</p>
                <p className="mt-1 flex items-center gap-1.5 text-xs font-semibold text-brand-700"><Clock className="h-3.5 w-3.5" />{DAYS[d.getDay()]} · {e.time}</p>
              </div>
            </Reveal>
          );
        })}
      </div>
    </div>
  );
}

type PollRes = { counts: number[]; total: number; mine: number | null; error?: string };
function Poll() {
  const [r, setR] = useState<PollRes | null>(null);
  const [busy, setBusy] = useState(false);
  useEffect(() => { fetch("/api/poll").then((x) => x.json()).then(setR).catch(() => {}); }, []);
  const voted = r?.mine !== null && r?.mine !== undefined;
  const den = Math.max(1, r?.total ?? 0);
  async function vote(i: number) {
    if (voted || busy) return;
    setBusy(true);
    try { const x = await fetch("/api/poll", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ option: i }) }); setR(await x.json()); } finally { setBusy(false); }
  }
  return (
    <Reveal delay={0.1} className="grain relative overflow-hidden rounded-[2rem] bg-navy p-7 text-white md:p-9">
      <div aria-hidden className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[radial-gradient(closest-side,rgba(46,150,210,0.5),transparent)]" />
      <div className="relative">
        <div className="flex items-center gap-3 font-display text-[0.7rem] font-bold uppercase tracking-[0.2em] text-sky"><span className="h-2 w-2 animate-pulse rounded-full bg-sky" />Sondazh i hapur</div>
        <h3 className="mt-4 font-display text-2xl font-extrabold leading-tight md:text-[1.7rem]">{poll.question}</h3>
        <p className="mt-2 text-sm text-white/55">Votoni me një klikim. Rezultatet do t&apos;i ndaj publikisht.</p>
        <div className="mt-6 space-y-2.5">
          {poll.options.map((o, i) => {
            const pct = r ? Math.round((r.counts[i] / den) * 100) : 0;
            const mine = r?.mine === i;
            return (
              <button key={o} onClick={() => vote(i)} disabled={voted || busy} className={`relative block w-full overflow-hidden rounded-xl border px-4 py-3.5 text-left transition ${mine ? "border-sky" : "border-white/15 hover:border-sky/70 disabled:hover:border-white/15"}`}>
                {voted && <motion.span initial={{ width: 0 }} animate={{ width: `${pct}%` }} transition={{ duration: 1, ease: [0.2, 0.8, 0.2, 1] }} className={`absolute inset-y-0 left-0 ${mine ? "bg-sky/40" : "bg-brand/30"}`} />}
                <span className="relative flex items-center justify-between gap-3">
                  <b className="flex items-center gap-2 font-semibold">{mine && <Check className="h-4 w-4 text-sky" />}{o}</b>
                  {voted && <em className="font-display not-italic font-extrabold">{pct}%</em>}
                </span>
              </button>
            );
          })}
        </div>
        <p className="mt-4 text-xs text-white/45">{voted ? `✓ Faleminderit për votën! ${r?.total} vota gjithsej.` : r?.total ? `${r.total} qytetarë kanë votuar.` : "Kliko një opsion për të votuar."}{r?.error ? ` ${r.error}` : ""}</p>
      </div>
    </Reveal>
  );
}

export function EventsPoll() {
  if (!sections.events && !sections.poll) return null;
  return (
    <section id="takimet" className="bg-white py-24 md:py-32">
      <div className={`container-x grid items-start gap-10 ${sections.events && sections.poll ? "lg:grid-cols-[1.1fr_0.9fr] lg:gap-14" : ""}`}>
        {sections.events && <Events />}
        {sections.poll && <div className={sections.events ? "lg:pt-16" : ""}><Poll /></div>}
      </div>
    </section>
  );
}

/* ---------------- Galeria ---------------- */
export function Gallery() {
  const [open, setOpen] = useState<number | null>(null);
  const spans = ["md:col-span-2 md:row-span-2", "", "", "md:row-span-2", "", ""];
  return (
    <section id="terreni" className="bg-paper py-24 md:py-32">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHead n="08" eyebrow="Në terren" title="Me njerëzit," accent="çdo ditë." />
          {contact.facebook && <a href={contact.facebook} target="_blank" rel="noopener" className="mb-12 inline-flex items-center gap-2 rounded-full border-2 border-brand px-6 py-3 font-display text-[0.72rem] font-bold uppercase tracking-[0.12em] text-brand-700 transition hover:bg-brand hover:text-white md:mb-16">Më shumë në Facebook <ArrowUpRight className="h-4 w-4" /></a>}
        </div>
        <Reveal className="grid auto-rows-[170px] grid-cols-2 gap-3 md:auto-rows-[210px] md:grid-cols-4 md:gap-4">
          {gallery.map((g, i) => (
            <button key={i} onClick={() => g.src && setOpen(i)} className={`group relative overflow-hidden rounded-2xl ${spans[i % spans.length]} ${g.src ? "cursor-zoom-in" : "cursor-default"}`}>
              {g.src ? <Image src={g.src} alt={g.cap} fill sizes="(max-width:768px) 50vw, 25vw" className="object-cover transition duration-700 group-hover:scale-105" /> : <PhotoSlot label="Foto" />}
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy/85 to-transparent p-4 pt-10 text-left text-sm font-semibold text-white">{g.cap}</span>
            </button>
          ))}
        </Reveal>
      </div>
      <AnimatePresence>
        {open !== null && gallery[open]?.src && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(null)} className="fixed inset-0 z-[100] grid place-items-center bg-navy-900/95 p-6" role="dialog">
            <div className="relative h-[80vh] w-full max-w-5xl"><Image src={gallery[open].src} alt={gallery[open].cap} fill className="object-contain" sizes="100vw" /></div>
            <button aria-label="Mbyll" className="absolute right-5 top-5 grid h-12 w-12 place-items-center rounded-full bg-white text-navy"><X /></button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

/* ---------------- Lajmet ---------------- */
export function News() {
  const [first, ...rest] = news;
  return (
    <section id="lajmet" className="bg-white py-24 md:py-32">
      <div className="container-x">
        <SectionHead n="09" eyebrow="Lajmet" title="Lajme dhe" accent="aktivitete." />
        <div className="grid gap-5 lg:grid-cols-2">
          {first && (
            <Reveal className="lg:row-span-2">
              <a href={first.link} className="group relative flex h-full min-h-[420px] flex-col justify-end overflow-hidden rounded-[2rem] p-8 text-white">
                <Sample on={first.sample} />
                {first.img ? <Image src={first.img} alt={first.t} fill sizes="(max-width:1024px) 100vw, 50vw" className="object-cover transition duration-700 group-hover:scale-105" /> : <PhotoSlot dark label="Foto e lajmit" className="items-start" />}
                <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-navy-900/40 to-transparent" />
                <div className="relative">
                  <span className="rounded-md bg-sky px-2.5 py-1 font-display text-[0.62rem] font-extrabold uppercase tracking-[0.16em] text-navy">{first.cat}</span>
                  <h3 className="mt-4 font-display text-2xl font-extrabold leading-tight md:text-3xl">{first.t}</h3>
                  <p className="mt-3 max-w-lg text-white/70">{first.d}</p>
                  <span className="mt-5 inline-flex items-center gap-2 font-display text-[0.72rem] font-bold uppercase tracking-[0.14em] text-sky">{first.date} · Lexo më shumë <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></span>
                </div>
              </a>
            </Reveal>
          )}
          {rest.map((n, i) => (
            <Reveal key={n.t} delay={0.08 * (i + 1)}>
              <a href={n.link} className="group relative grid h-full overflow-hidden rounded-[2rem] border border-line bg-paper transition hover:border-transparent hover:shadow-[0_30px_60px_-30px_rgba(10,34,56,0.35)] sm:grid-cols-[200px_1fr]">
                <Sample on={n.sample} />
                <div className="relative aspect-[16/10] overflow-hidden sm:aspect-auto">
                  {n.img ? <Image src={n.img} alt={n.t} fill sizes="200px" className="object-cover transition duration-700 group-hover:scale-105" /> : <PhotoSlot label="Foto" />}
                </div>
                <div className="flex flex-col p-6">
                  <span className="font-display text-[0.64rem] font-extrabold uppercase tracking-[0.16em] text-brand-700">{n.cat} · <span className="text-mute">{n.date}</span></span>
                  <h3 className="mt-2 font-display text-lg font-bold leading-snug">{n.t}</h3>
                  <p className="mt-2 text-sm text-mute">{n.d}</p>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-4 font-display text-[0.7rem] font-bold uppercase tracking-[0.14em] text-brand-700">Lexo më shumë <ArrowUpRight className="h-4 w-4" /></span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
