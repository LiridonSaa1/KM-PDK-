"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Camera, Check, Clock, MapPin, Maximize2, X } from "lucide-react";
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
  /* Çdo 6 foto mbushin rrjetën plotësisht, pa vende bosh:
     kompjuter (4 kolona): 2×2, 1, 1, 2 gjerë, 2 gjerë, 2 gjerë
     telefon (2 kolona):   gjerë, 1, 1, gjerë, 1, 1 */
  const spans = [
    "col-span-2 md:row-span-2",
    "",
    "",
    "col-span-2",
    "md:col-span-2",
    "md:col-span-2",
  ];
  const fb = contact.facebook ? (
    <a href={contact.facebook} target="_blank" rel="noopener" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border-2 border-brand px-6 py-3 font-display text-[0.72rem] font-bold uppercase tracking-[0.12em] text-brand-700 transition hover:bg-brand hover:text-white">
      Më shumë në Facebook <ArrowUpRight className="h-4 w-4" />
    </a>
  ) : null;
  return (
    <section id="terreni" className="bg-white py-24 md:py-32">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHead n="06" eyebrow="Në terren" title="Me njerëzit," accent="çdo ditë." lead="Takime, vizita dhe ditë të hapura, nga fshatrat e Kaçanikut deri në Kuvend." />
          {fb && <div className="mb-16 hidden md:block">{fb}</div>}
        </div>
        <Reveal className="grid grid-flow-dense auto-rows-[160px] grid-cols-2 gap-2.5 md:auto-rows-[200px] md:grid-cols-4 md:gap-4">
          {items.map((g, i) => {
            const n = String(i + 1).padStart(2, "0");
            const big = i % spans.length === 0;
            return (
              <button
                key={i}
                type="button"
                onClick={() => g.src && setOpen(i)}
                aria-label={g.src ? `Hap foton: ${g.cap}` : undefined}
                className={`group relative overflow-hidden rounded-[18px] md:rounded-[20px] ${spans[i % spans.length]} ${g.src ? "cursor-zoom-in bg-navy" : "cursor-default border border-[#d3e6f2] bg-[#e8f4fa]"}`}
              >
                {g.src ? (
                  <>
                    <Image src={g.src} alt={g.cap} fill sizes="(max-width:768px) 100vw, 50vw" className="object-cover transition duration-700 group-hover:scale-105" />
                    <span aria-hidden className="absolute inset-x-0 bottom-0 h-[55%] bg-gradient-to-t from-navy/85 to-transparent" />
                    <span aria-hidden className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-white/90 text-navy opacity-90 transition group-hover:opacity-100"><Maximize2 className="h-4 w-4" /></span>
                    <span className="absolute bottom-3.5 left-4 flex items-baseline gap-2 text-left text-white md:bottom-4 md:left-5">
                      <span className="font-display text-[0.65rem] font-extrabold text-sky">{n}</span>
                      <span className="font-display text-base font-bold md:text-lg">{g.cap}</span>
                    </span>
                  </>
                ) : (
                  <>
                    <span aria-hidden className={`absolute left-1/2 top-1/2 grid -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-brand-700 ${big ? "h-12 w-12 md:h-14 md:w-14" : "h-10 w-10 md:h-11 md:w-11"}`}>
                      <Camera className={big ? "h-[22px] w-[22px] md:h-6 md:w-6" : "h-[18px] w-[18px] md:h-5 md:w-5"} strokeWidth={1.8} />
                    </span>
                    <span className="absolute bottom-2.5 left-2.5 right-2.5 flex md:bottom-3.5 md:left-3.5 md:right-auto">
                      <span className="inline-flex items-center gap-1.5 rounded-2xl bg-white px-2.5 py-1.5 text-left text-[0.8rem] font-semibold leading-tight text-navy shadow-[0_8px_20px_-12px_rgba(10,34,56,0.4)] md:gap-2 md:rounded-full md:px-3 md:text-[0.84rem]">
                        <span className="font-display text-[0.62rem] font-extrabold text-brand">{n}</span>{g.cap}
                      </span>
                    </span>
                  </>
                )}
              </button>
            );
          })}
        </Reveal>
        {fb && <div className="mt-6 flex flex-col md:hidden">{fb}</div>}
      </div>
      <AnimatePresence>
        {open !== null && items[open]?.src && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(null)} className="fixed inset-0 z-[100] grid place-items-center bg-navy-900/95 p-6" role="dialog">
            <div className="relative h-[80vh] w-full max-w-5xl"><Image src={items[open].src} alt={items[open].cap} fill className="object-contain" sizes="100vw" /></div>
            <button aria-label="Mbyll" className="absolute right-5 top-5 grid h-12 w-12 place-items-center rounded-full bg-white text-navy"><X /></button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

/* ---------------- Lajmet ---------------- */
type NewsItem = { cat: string; t: string; d: string; date: string; img: string; link: string; sample?: boolean };
export function News({ items = news }: { items?: NewsItem[] }) {
  const [first, ...rest] = items;
  return (
    <section id="lajmet" className="bg-white py-24 md:py-32">
      <div className="container-x">
        <SectionHead n="08" eyebrow="Lajmet" title="Lajme dhe" accent="aktivitete." />
        {/* Telefon: lajmi kryesor si kartë e madhe + listë kompakte me foto të vogël.
            sm e lart: kartat si më parë. */}
        <div className={`grid sm:gap-5 ${rest.length ? "lg:grid-cols-2" : ""}`}>
          {first && (
            <Reveal className="mb-6 sm:mb-0 lg:row-span-2">
              {/* Foto lart e pambuluar, teksti poshtë në sfond të errët: titulli s'bie më mbi fytyra */}
              <a href={first.link} className={`group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-navy-900 text-white sm:rounded-[2rem] ${rest.length ? "" : "lg:flex-row"}`}>
                <Sample on={first.sample} />
                <div className={`relative aspect-[16/10] w-full shrink-0 overflow-hidden lg:aspect-auto lg:min-h-[300px] ${rest.length ? "lg:flex-1" : "lg:min-h-[420px] lg:w-[55%]"}`}>
                  {first.img ? <Image src={first.img} alt={first.t} fill sizes="(max-width:1024px) 100vw, 50vw" className="object-cover object-[50%_25%] transition duration-700 group-hover:scale-105" /> : <PhotoSlot dark label="Foto e lajmit" />}
                  <div className={`absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-navy-900 to-transparent ${rest.length ? "" : "lg:hidden"}`} />
                  <span className="absolute left-5 top-5 rounded-md bg-sky px-2.5 py-1 font-display text-[0.62rem] font-extrabold uppercase tracking-[0.16em] text-navy sm:left-6 sm:top-6">{first.cat}</span>
                </div>
                <div className={`relative px-6 pb-7 pt-2 sm:px-8 sm:pb-8 ${rest.length ? "" : "lg:flex lg:flex-1 lg:flex-col lg:justify-center lg:p-12"}`}>
                  <span className="font-display text-[0.7rem] font-bold uppercase tracking-[0.16em] text-sky">{first.date}</span>
                  <h3 className="mt-2 font-display text-[1.45rem] font-extrabold leading-[1.2] md:text-[1.75rem]">{first.t}</h3>
                  <p className="mt-3 line-clamp-3 max-w-xl leading-relaxed text-white/75">{first.d}</p>
                  <span className="mt-5 inline-flex items-center gap-2 font-display text-[0.72rem] font-bold uppercase tracking-[0.14em] text-sky">Lexo më shumë <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></span>
                </div>
              </a>
            </Reveal>
          )}
          {rest.map((n, i) => (
            <Reveal key={n.t} delay={0.08 * (i + 1)}>
              <a href={n.link} className={`group relative flex h-full gap-4 border-t border-line py-4 transition sm:grid sm:grid-cols-[200px_1fr] sm:gap-0 sm:overflow-hidden sm:rounded-[2rem] sm:border sm:bg-paper sm:py-0 sm:hover:border-transparent sm:hover:shadow-[0_30px_60px_-30px_rgba(10,34,56,0.35)] ${i === rest.length - 1 ? "border-b" : ""}`}>
                <Sample on={n.sample} />
                <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-[18px] sm:h-auto sm:w-auto sm:rounded-none">
                  {n.img ? <Image src={n.img} alt={n.t} fill sizes="(max-width:640px) 96px, 200px" className="object-cover transition duration-700 group-hover:scale-105" /> : <PhotoSlot label="Foto" className="p-2 sm:p-4" />}
                </div>
                <div className="flex min-w-0 flex-col sm:p-6">
                  <span className={`block font-display text-[0.64rem] font-extrabold uppercase tracking-[0.16em] text-brand-700 ${n.sample ? "pr-28" : ""}`}>{n.cat} · <span className="text-mute">{n.date}</span></span>
                  <h3 className="mt-1.5 font-display text-base font-bold leading-snug sm:mt-2 sm:text-lg">{n.t}</h3>
                  <p className="mt-1.5 line-clamp-2 text-[0.84rem] leading-relaxed text-mute sm:mt-2 sm:line-clamp-none sm:text-sm sm:leading-normal">{n.d}</p>
                  <span className="mt-auto hidden items-center gap-1.5 pt-4 font-display text-[0.7rem] font-bold uppercase tracking-[0.14em] text-brand-700 sm:inline-flex">Lexo më shumë <ArrowUpRight className="h-4 w-4" /></span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
