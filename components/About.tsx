"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import { about as defaultAbout, media, person } from "@/content/site";

type AboutData = { title: string; accent: string; intro: string; timeline: { y: string; k: string; t: string; s: string }[] };
import { PhotoSlot, Reveal } from "./ui";

/** Sa milisekonda qëndron çdo hap para se të kalojë te tjetri */
const AUTO_MS = 5000;

/* ---------------- Për mua: rrugëtimi në vite ---------------- */
export default function About({ about = defaultAbout as AboutData }: { about?: AboutData }) {
  const steps = about.timeline;
  const n = steps.length;
  const [i, setI] = useState(0);
  const cur = steps[i];

  /* Auto-play: kalon vetë çdo AUTO_MS dhe rifillon nga fillimi pas "Sot".
     Ndalet kur kursori/fokusi është mbi vijën kohore, kur seksioni s’duket në ekran,
     kur vizitori zgjedh “Pauzë”, ose kur sistemi kërkon më pak lëvizje. */
  const reduce = useReducedMotion();
  const [playing, setPlaying] = useState(true);
  const [hold, setHold] = useState(false);
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const running = playing && !hold && visible && !reduce;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  /* Një animacion i vetëm CSS mbush njëkohësisht vijën dhe shiritin e progresit.
     Kur mbaron, kalon te hapi tjetër; pauza e ngrin aty ku është. */
  const fill = (extra = "") => ({
    animation: reduce ? "none" : `km-fill ${AUTO_MS}ms linear forwards`,
    animationPlayState: running ? "running" : "paused",
    transform: reduce ? "scaleX(0)" : undefined,
    ...(extra ? { transformOrigin: extra } : {}),
  });
  const next = () => setI((k) => (k + 1) % n);

  /* Mobile: mban skedën aktive në pamje (një skedë para saj mbetet e dukshme) */
  const chipsRef = useRef<HTMLOListElement>(null);
  useEffect(() => {
    const el = chipsRef.current;
    const chip = el?.children[i] as HTMLElement | undefined;
    if (!el || !chip || el.offsetParent === null) return;
    const left = el.scrollLeft + chip.getBoundingClientRect().left - el.getBoundingClientRect().left - 116;
    el.scrollTo({ left: Math.max(0, left), behavior: "smooth" });
  }, [i]);

  return (
    <section id="per-mua" aria-labelledby="per-mua-titulli" className="bg-white py-16 md:py-20">
      <div className="container-x flex flex-col gap-12">
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_400px]">
          <Reveal className="flex flex-col gap-4">
            <span className="text-xs font-bold tracking-[0.16em] text-brand-700">PËR MUA</span>
            <h2 id="per-mua-titulli" className="font-display text-[clamp(2rem,4vw,2.75rem)] font-extrabold leading-[1.06] tracking-[-0.02em] text-ink">
              {about.title} <span className="text-brand-700">{about.accent}</span>
            </h2>
            <p className="max-w-[560px] text-[1.05rem] leading-relaxed text-mute">{about.intro}</p>
          </Reveal>
          <Reveal delay={0.1} className="relative h-[300px] overflow-hidden rounded-3xl bg-navy">
            {media.assembly ? (
              <Image src={media.assembly} alt={`${person.firstName} ${person.lastName} në Kuvendin e Republikës së Kosovës`} fill sizes="(max-width:1024px) 90vw, 400px" className="object-cover object-[30%_30%]" />
            ) : <PhotoSlot label="Foto në Kuvendin e Kosovës" dark />}
          </Reveal>
        </div>

        {/* Mobile: vitet si skeda + karta + shigjeta (pa kalim automatik) */}
        <Reveal delay={0.15} className="flex flex-col md:hidden">
          <ol ref={chipsRef} aria-label="Rrugëtimi në vite" className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-3.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {steps.map((s, k) => {
              const active = k === i;
              return (
                <li key={s.y + s.k} className="shrink-0">
                  <button
                    type="button"
                    onClick={() => setI(k)}
                    aria-pressed={active}
                    className={`flex min-h-[60px] flex-col items-start justify-center gap-0.5 rounded-2xl px-4 py-2 transition-colors duration-300 ${active ? "bg-brand-700 text-white" : `border border-line bg-white ${k < i ? "text-ink" : "text-mute"}`}`}
                  >
                    <span className="font-display text-base font-extrabold">{s.y}</span>
                    <span className={`whitespace-nowrap text-xs ${active ? "text-sky-100" : "text-mute"}`}>{s.k}</span>
                  </button>
                </li>
              );
            })}
          </ol>
          <span aria-hidden className="block h-[3px] overflow-hidden rounded-full bg-line">
            <span className="block h-full rounded-full bg-brand-700 transition-[width] duration-400" style={{ width: `${((i + 1) / n) * 100}%` }} />
          </span>

          <div className="relative mt-4 min-h-[196px] overflow-hidden rounded-3xl bg-brand-800 p-6 text-white" aria-live="polite">
            <AnimatePresence mode="wait">
              <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.25 }} className="flex flex-col gap-2.5">
                <span className="text-[0.7rem] font-bold tracking-[0.16em] text-sky-100">{cur.y} · {cur.k.toUpperCase()}</span>
                <b className="font-display text-[1.3rem] font-extrabold leading-tight">{cur.t}</b>
                <p className="text-[0.92rem] leading-relaxed text-sky-100">{cur.s}</p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-3 flex items-center gap-2.5">
            <button type="button" onClick={() => setI(Math.max(0, i - 1))} disabled={i === 0} aria-label="Hapi i mëparshëm" className="grid h-12 w-14 place-items-center rounded-2xl border border-line bg-white text-ink transition disabled:opacity-40">
              <ArrowLeft className="h-[18px] w-[18px]" />
            </button>
            <span className="flex-1 text-center font-display text-xl font-extrabold text-ink">{i + 1}<span className="text-sm text-mute"> / {n}</span></span>
            <button type="button" onClick={() => setI(Math.min(n - 1, i + 1))} disabled={i === n - 1} aria-label="Hapi tjetër" className="grid h-12 w-14 place-items-center rounded-2xl bg-navy text-white transition disabled:opacity-40">
              <ArrowRight className="h-[18px] w-[18px]" />
            </button>
          </div>
        </Reveal>

        <div
          ref={ref}
          className="hidden md:block"
          onMouseEnter={() => setHold(true)}
          onMouseLeave={() => setHold(false)}
          onFocusCapture={() => setHold(true)}
          onBlurCapture={() => setHold(false)}
        >
        <Reveal delay={0.15} className="flex flex-col gap-7">
          {/* Vija kohore */}
          <div className="-mx-5 overflow-x-auto px-5 pb-1">
            <ol aria-label="Rrugëtimi në vite" className="grid min-w-[700px]" style={{ gridTemplateColumns: `repeat(${n}, minmax(100px, 1fr))` }}>
              {steps.map((s, k) => {
                const active = k === i;
                const past = k < i;
                return (
                  <li key={s.y + s.k} className="relative flex justify-center">
                    {k < n - 1 && (
                      <span aria-hidden className="absolute left-1/2 top-[62px] w-full">
                        <span className="block border-t-[3px] border-dotted border-[#a9bcce]" />
                        <motion.span
                          className="absolute inset-x-0 top-0 block origin-left border-t-[3px] border-solid border-brand-700"
                          initial={false}
                          animate={{ scaleX: past ? 1 : 0 }}
                          transition={{ duration: k === i - 1 ? 0 : past ? 0.45 : 0.6, ease: [0.2, 0.8, 0.2, 1] }}
                        />
                        {active && (
                          <span
                            key={`seg-${i}`}
                            className="absolute inset-x-0 top-0 block origin-left border-t-[3px] border-solid border-brand-700"
                            style={fill("left")}
                          />
                        )}
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={() => setI(k)}
                      aria-pressed={active}
                      aria-label={`${s.y}: ${s.k}`}
                      className={`relative flex min-h-11 flex-col items-center gap-3.5 px-1.5 py-2 transition-colors ${active ? "text-navy" : past ? "text-brand-700" : "text-mute hover:text-navy"}`}
                    >
                      <span className={`font-display text-[1.375rem] ${active ? "font-extrabold" : "font-bold"}`}>{s.y}</span>
                      <span className="grid h-[22px] w-[22px] place-items-center">
                        {active ? (
                          <span className="h-[22px] w-[22px] rounded-full bg-brand-700 shadow-[0_0_0_6px_rgba(28,116,168,0.18)]" />
                        ) : past ? (
                          <span className="h-3.5 w-3.5 rounded-full border-[3px] border-white bg-brand-700 shadow-[0_0_0_2px_var(--color-brand-700)]" />
                        ) : (
                          <span className="h-3 w-3 rounded-full border-2 border-[#8fa3b6] bg-white" />
                        )}
                      </span>
                      <span className={`text-[0.8rem] ${active ? "font-semibold text-navy" : past ? "font-medium text-mute" : "font-medium"}`}>{s.k}</span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>

          {/* Detajet e vitit */}
          <div className="flex flex-wrap gap-4">
            <div className="relative min-h-[180px] min-w-0 flex-[999_1_480px] overflow-hidden rounded-3xl bg-brand-800 p-7 text-white md:p-8" aria-live="polite">
              <AnimatePresence mode="wait">
                <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.25 }} className="flex flex-col gap-3">
                  <span className="text-xs font-bold tracking-[0.16em] text-sky-100">{cur.y} · {cur.k.toUpperCase()}</span>
                  <b className="font-display text-[1.6rem] font-bold leading-tight">{cur.t}</b>
                  <p className="leading-relaxed text-sky-100">{cur.s}</p>
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="flex min-w-0 flex-[1_1_240px] flex-col justify-between gap-4 rounded-3xl border border-line bg-white p-6">
              <div className="flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setPlaying((p) => !p)}
                  aria-label={playing ? "Ndalo kalimin automatik" : "Nis kalimin automatik"}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line px-4 text-sm font-semibold text-navy transition hover:bg-paper"
                >
                  {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                  {playing ? "Pauzë" : "Luaj"}
                </button>
                <span className="font-display text-[1.75rem] font-extrabold text-ink">{i + 1}<span className="text-base text-mute"> / {n}</span></span>
              </div>
              <span aria-hidden className="relative block h-1 overflow-hidden rounded-full bg-line">
                <span
                  key={`bar-${i}`}
                  onAnimationEnd={next}
                  className="absolute inset-y-0 left-0 block w-full origin-left rounded-full bg-brand-700"
                  style={fill()}
                />
              </span>
              <div className="flex gap-2">
                <button type="button" onClick={() => setI((i - 1 + n) % n)} aria-label="Hapi i mëparshëm" className="grid min-h-12 flex-1 place-items-center rounded-2xl border border-line text-navy transition hover:bg-paper">
                  <ArrowLeft className="h-[18px] w-[18px]" />
                </button>
                <button type="button" onClick={() => setI((i + 1) % n)} aria-label="Hapi tjetër" className="grid min-h-12 flex-1 place-items-center rounded-2xl bg-navy text-white transition hover:bg-navy-800">
                  <ArrowRight className="h-[18px] w-[18px]" />
                </button>
              </div>
            </div>
          </div>
        </Reveal>
        </div>
      </div>
    </section>
  );
}
