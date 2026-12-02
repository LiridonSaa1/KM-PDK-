"use client";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Camera, Check, ChevronLeft, ChevronRight, Clock, MapPin, Maximize2, X } from "lucide-react";
import { events, gallery, news, poll, sections } from "@/content/site";
import { useContact } from "./ContactContext";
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
      <SectionHead n="06" eyebrow="Kalendari" title="Ku jam" accent="këtë javë." lead="Takime në komunat e fshatrat anembanë Kosovës dhe ditë të hapura në zyrë. Ejani pa termin." />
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
      <div className={`container-x grid grid-cols-1 items-start gap-10 ${sections.events && sections.poll ? "lg:grid-cols-[1.1fr_0.9fr] lg:gap-14" : ""}`}>
        {sections.events && <Events />}
        {sections.poll && <div className={sections.events ? "lg:pt-16" : "mx-auto w-full max-w-2xl"}><Poll /></div>}
      </div>
    </section>
  );
}

/* ---------------- Galeria ---------------- */
type GalleryItem = { src: string; cap: string };
export function Gallery({ items = gallery }: { items?: GalleryItem[] }) {
  const contact = useContact();
  const [open, setOpen] = useState<number | null>(null);
  const track = useRef<HTMLDivElement>(null);
  const [edge, setEdge] = useState({ start: true, end: true });
  const [progress, setProgress] = useState(0);
  const photos = useMemo(() => items.map((g, i) => ({ ...g, i })).filter((g) => g.src), [items]);

  const measure = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft >= max - 8 });
    setProgress(max > 0 ? el.scrollLeft / max : 1);
  }, []);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    measure();
    el.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure);
    return () => { el.removeEventListener("scroll", measure); window.removeEventListener("resize", measure); };
  }, [measure, items]);

  const go = (dir: 1 | -1) => {
    const el = track.current;
    const card = el?.firstElementChild as HTMLElement | null;
    if (!el) return;
    el.scrollBy({ left: dir * (card ? card.offsetWidth + 16 : el.clientWidth), behavior: "smooth" });
  };

  /* Shfletimi i fotove të hapura: shigjetat dhe Esc */
  const step = useCallback((dir: 1 | -1) => {
    setOpen((cur) => {
      if (cur === null || !photos.length) return cur;
      const at = photos.findIndex((p) => p.i === cur);
      return photos[(at + dir + photos.length) % photos.length].i;
    });
  }, [photos]);
  useEffect(() => {
    if (open === null) return;
    const h = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [open, step]);

  const arrow = "grid h-12 w-12 place-items-center rounded-full border border-line bg-white text-navy transition hover:border-brand hover:text-brand-700 disabled:pointer-events-none disabled:opacity-35";
  const scrollable = !(edge.start && edge.end);
  const arrows = scrollable && (
    <>
      <button type="button" aria-label="Fotot e mëparshme" onClick={() => go(-1)} disabled={edge.start} className={arrow}><ChevronLeft className="h-5 w-5" /></button>
      <button type="button" aria-label="Fotot e tjera" onClick={() => go(1)} disabled={edge.end} className={arrow}><ChevronRight className="h-5 w-5" /></button>
    </>
  );
  const fb = contact.facebook ? (
    <a href={contact.facebook} target="_blank" rel="noopener" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border-2 border-brand px-6 py-3 font-display text-[0.72rem] font-bold uppercase tracking-[0.12em] text-brand-700 transition hover:bg-brand hover:text-white">
      Më shumë në Facebook <ArrowUpRight className="h-4 w-4" />
    </a>
  ) : null;
  return (
    <section id="terreni" className="bg-white py-24 md:py-32">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHead n="07" eyebrow="Në terren" title="Me njerëzit," accent="çdo ditë." lead="Takime, vizita dhe ditë të hapura, nga fshatrat e Kaçanikut deri në Kuvend." />
          <div className="mb-16 hidden items-center gap-3 md:flex">{fb}{arrows}</div>
        </div>

        <Reveal>
          <div ref={track} className="-mx-1 -mt-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-1 pb-2 [scrollbar-width:none] md:-mt-8 [&::-webkit-scrollbar]:hidden">
            {items.map((g, i) => (
              <button
                key={i}
                type="button"
                onClick={() => g.src && setOpen(i)}
                aria-label={g.src ? `Hap foton: ${g.cap}` : `Vend për foto: ${g.cap}`}
                className={`group relative aspect-[4/5] w-[78%] shrink-0 snap-start overflow-hidden rounded-[1.5rem] sm:w-[calc((100%-16px)/2)] lg:w-[calc((100%-32px)/3)] xl:w-[calc((100%-48px)/4)] ${g.src ? "cursor-zoom-in bg-navy" : "cursor-default border border-[#d3e6f2] bg-[#e8f4fa]"}`}
              >
                {g.src ? (
                  <>
                    <Image src={g.src} alt={g.cap} fill sizes="(max-width:640px) 78vw, (max-width:1024px) 50vw, (max-width:1280px) 33vw, 25vw" className="object-cover transition duration-700 group-hover:scale-105" />
                    <span aria-hidden className="absolute inset-0 bg-navy/0 transition group-hover:bg-navy/15" />
                    <span aria-hidden className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full bg-white/90 text-navy opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100"><Maximize2 className="h-4 w-4" /></span>
                  </>
                ) : (
                  <span aria-hidden className="absolute left-1/2 top-1/2 grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-brand-700">
                    <Camera className="h-[22px] w-[22px]" strokeWidth={1.8} />
                  </span>
                )}
              </button>
            ))}
          </div>
        </Reveal>

        {/* Shiriti i progresit; shigjetat poshtë në telefon */}
        <div className="mt-6 flex items-center gap-4">
          <div className="h-1 flex-1 overflow-hidden rounded-full bg-line" aria-hidden>
            <div className="h-full rounded-full bg-brand transition-[width] duration-300" style={{ width: `${Math.max(12, progress * 100)}%` }} />
          </div>
          {arrows && <div className="flex shrink-0 gap-2 md:hidden">{arrows}</div>}
        </div>
        {fb && <div className="mt-6 flex flex-col md:hidden">{fb}</div>}
      </div>
      <AnimatePresence>
        {open !== null && items[open]?.src && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(null)} className="fixed inset-0 z-[100] grid place-items-center bg-navy-900/95 p-6" role="dialog" aria-modal="true" aria-label={items[open].cap}>
            <div className="relative h-[80vh] w-full max-w-5xl"><Image src={items[open].src} alt={items[open].cap} fill className="object-contain" sizes="100vw" /></div>
            <button aria-label="Mbyll" className="absolute right-5 top-5 grid h-12 w-12 place-items-center rounded-full bg-white text-navy"><X /></button>
            {photos.length > 1 && (
              <>
                <button type="button" aria-label="Foto e mëparshme" onClick={(e) => { e.stopPropagation(); step(-1); }} className="absolute left-4 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-navy hover:bg-white"><ChevronLeft className="h-5 w-5" /></button>
                <button type="button" aria-label="Foto tjetër" onClick={(e) => { e.stopPropagation(); step(1); }} className="absolute right-4 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-navy hover:bg-white"><ChevronRight className="h-5 w-5" /></button>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}


/* ---------------- Lajmet ---------------- */
type NewsItem = { cat: string; t: string; d: string; date: string; img: string; link: string; sample?: boolean };
/* Karta të njëjta në një slider: rrëshqitje me gisht në telefon, shigjeta në kompjuter,
   dhe kategori sipër kur lajmet kanë më shumë se një kategori. */
export function News({ items = news }: { items?: NewsItem[] }) {
  const cats = useMemo(() => Array.from(new Set(items.map((n) => n.cat).filter(Boolean))), [items]);
  const [cat, setCat] = useState<string | null>(null);
  const list = cat ? items.filter((n) => n.cat === cat) : items;
  const track = useRef<HTMLDivElement>(null);
  const [edge, setEdge] = useState({ start: true, end: true });

  const measure = useCallback(() => {
    const el = track.current;
    if (!el) return;
    setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 8 });
  }, []);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    el.scrollTo({ left: 0 });
    measure();
    el.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure);
    return () => { el.removeEventListener("scroll", measure); window.removeEventListener("resize", measure); };
  }, [measure, cat, items]);

  const go = (dir: 1 | -1) => {
    const el = track.current;
    const card = el?.firstElementChild as HTMLElement | null;
    if (!el) return;
    el.scrollBy({ left: dir * (card ? card.offsetWidth + 24 : el.clientWidth), behavior: "smooth" });
  };

  const arrow = "grid h-12 w-12 place-items-center rounded-full border border-line bg-white text-navy transition hover:border-brand hover:text-brand-700 disabled:pointer-events-none disabled:opacity-35";
  const scrollable = !(edge.start && edge.end);

  return (
    <section id="lajmet" className="bg-paper py-24 md:py-32">
      <div className="container-x">
        <SectionHead n="09" eyebrow="Lajmet" title="Lajme dhe" accent="aktivitete." />

        <div className="-mt-4 mb-8 flex items-center justify-between gap-4 md:-mt-8">
          {cats.length > 1 ? (
            <div className="-mx-1 flex min-w-0 gap-2 overflow-x-auto px-1 py-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" role="group" aria-label="Kategoritë e lajmeve">
              {[null, ...cats].map((c) => {
                const on = cat === c;
                return (
                  <button key={c ?? "all"} type="button" aria-pressed={on} onClick={() => setCat(c)}
                    className={`min-h-11 shrink-0 rounded-full px-5 font-display text-[0.8rem] font-bold transition ${on ? "bg-navy text-white" : "border border-line bg-white text-navy hover:border-brand"}`}>
                    {c ?? "Të gjitha"}
                  </button>
                );
              })}
            </div>
          ) : <span />}
          {scrollable && (
            <div className="flex shrink-0 gap-2">
              <button type="button" aria-label="Lajmi i mëparshëm" onClick={() => go(-1)} disabled={edge.start} className={arrow}><ChevronLeft className="h-5 w-5" /></button>
              <button type="button" aria-label="Lajmi tjetër" onClick={() => go(1)} disabled={edge.end} className={arrow}><ChevronRight className="h-5 w-5" /></button>
            </div>
          )}
        </div>

        <div ref={track} className="-mx-1 flex snap-x snap-mandatory gap-6 overflow-x-auto px-1 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {list.map((n) => (
            <a key={n.t} href={n.link}
              className="group relative flex w-[86%] shrink-0 snap-start flex-col overflow-hidden rounded-[1.5rem] border border-line bg-white transition hover:border-transparent hover:shadow-[0_30px_60px_-30px_rgba(10,34,56,0.35)] sm:w-[calc((100%-24px)/2)] lg:w-[calc((100%-48px)/3)]">
              <Sample on={n.sample} />
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                {n.img ? <Image src={n.img} alt={n.t} fill sizes="(max-width:640px) 86vw, (max-width:1024px) 50vw, 33vw" className="object-cover object-[50%_25%] transition duration-700 group-hover:scale-105" /> : <PhotoSlot label="Foto e lajmit" />}
                {n.cat && <span className="absolute left-4 top-4 rounded-md bg-sky px-2.5 py-1 font-display text-[0.62rem] font-extrabold uppercase tracking-[0.16em] text-navy">{n.cat}</span>}
              </div>
              <div className="flex flex-1 flex-col p-6">
                <span className="font-display text-[0.72rem] font-bold tracking-[0.12em] text-mute">{n.date}</span>
                <h3 className="mt-2 line-clamp-3 font-display text-lg font-extrabold leading-snug text-navy">{n.t}</h3>
                <p className="mt-2 line-clamp-3 text-[0.94rem] leading-relaxed text-mute">{n.d}</p>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-5 font-display text-[0.72rem] font-extrabold uppercase tracking-[0.14em] text-brand-700">Lexo më shumë <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
