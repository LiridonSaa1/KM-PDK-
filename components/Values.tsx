"use client";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { values as defaultValues } from "@/content/site";

type ValueItem = { icon: string; title: string; text: string };
import { ArrowLeft, ArrowRight } from "lucide-react";
import { ICONS } from "@/lib/icons";

const ease = [0.2, 0.8, 0.2, 1] as const;
const STEP = 4200; // ms për çdo kartë në rotacionin automatik

/* ---------------- Vlerat ----------------
   Seksion i çelët (pa brez të dytë blu). Sfondi blu "rrëshqet" nga karta në kartë
   automatikisht; me mi sipër ndalet dhe ndjek kartën ku jeni. */
export default function Values({ items: values = defaultValues as unknown as ValueItem[] }: { items?: ValueItem[] }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.35 });
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const running = inView && !paused && !reduce;

  useEffect(() => {
    if (!running) return;
    const t = setTimeout(() => setActive((a) => (a + 1) % values.length), STEP);
    return () => clearTimeout(t);
  }, [running, active]);

  const spotlight = (e: MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <section id="vlerat" aria-labelledby="vlerat-titulli" className="relative overflow-hidden bg-paper pb-20 pt-16 md:pb-28 md:pt-24">
      {/* Fjala e madhe në sfond */}
      <motion.span
        aria-hidden
        initial={{ opacity: 0, x: 80 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1.4, ease }}
        className="pointer-events-none absolute -top-6 right-[-2%] select-none font-display text-[clamp(4.5rem,18vw,16rem)] font-black leading-none tracking-[-0.05em] text-brand-800/[0.04]"
      >
        VLERAT
      </motion.span>

      <div className="container-x relative">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
          <div>
            <motion.span
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease }}
              className="inline-flex items-center gap-2.5 text-xs font-bold tracking-[0.18em] text-brand-700"
            >
              <span className="h-px w-8 bg-brand-700" /> VLERAT
            </motion.span>
            <motion.h2 id="vlerat-titulli" initial="hidden" whileInView="show" viewport={{ once: true }} className="mt-3 font-display text-[clamp(2rem,4vw,3rem)] font-extrabold leading-[1.05] tracking-[-0.02em] text-ink">
              {["Katër", "parime,"].map((w, i) => (
                <span key={w} className="inline-block overflow-hidden pb-1 align-bottom">
                  <motion.span className="inline-block" variants={{ hidden: { y: "110%" }, show: { y: 0, transition: { delay: 0.08 * i, duration: 0.8, ease } } }}>
                    {w}&nbsp;
                  </motion.span>
                </span>
              ))}
              <br />
              {["një", "qëllim."].map((w, i) => (
                <span key={w} className="inline-block overflow-hidden pb-1 align-bottom">
                  <motion.span className="inline-block text-brand-700" variants={{ hidden: { y: "110%" }, show: { y: 0, transition: { delay: 0.16 + 0.08 * i, duration: 0.8, ease } } }}>
                    {w}&nbsp;
                  </motion.span>
                </span>
              ))}
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.8, ease }}
            className="max-w-[380px] leading-relaxed text-mute"
          >
            Këto vlera qëndrojnë pas çdo nisme në Kuvend dhe çdo takimi me qytetarët.
          </motion.p>
        </div>

        <MobileCarousel values={values} />

        <div
          ref={ref}
          onMouseLeave={() => setPaused(false)}
          className="mt-12 hidden gap-4 sm:grid [perspective:1400px] sm:grid-cols-2 lg:mt-14 lg:grid-cols-4"
        >
          {values.map((v, i) => {
            const Icon = ICONS[v.icon];
            const on = active === i;
            return (
              <motion.article
                key={v.title}
                initial={{ opacity: 0, y: 70, rotateX: -18 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: 0.12 * i, duration: 0.9, ease }}
                onMouseEnter={() => { setPaused(true); setActive(i); }}
                onMouseMove={spotlight}
                onFocus={() => { setPaused(true); setActive(i); }}
                onBlur={() => setPaused(false)}
                tabIndex={0}
                aria-current={on ? "true" : undefined}
                className="group relative flex min-h-[300px] cursor-default flex-col overflow-hidden rounded-[28px] bg-white p-7 shadow-[0_24px_50px_-30px_rgba(10,34,56,0.35)] outline-none lg:min-h-[360px]"
              >
                {/* Sfondi blu që rrëshqet nga karta në kartë */}
                {on && (
                  <motion.div
                    layoutId="values-active"
                    transition={{ type: "spring", stiffness: 260, damping: 30 }}
                    className="absolute inset-0 rounded-[28px] bg-gradient-to-br from-brand-700 via-brand-800 to-navy-800"
                  />
                )}
                {/* Drita që ndjek miun */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  style={{ background: "radial-gradient(260px circle at var(--mx,50%) var(--my,50%), rgba(135,206,235,0.28), transparent 70%)" }}
                />

                <motion.span
                  aria-hidden
                  animate={{ y: on ? 0 : 24, opacity: on ? 1 : 0.7 }}
                  transition={{ duration: 0.7, ease }}
                  className={`pointer-events-none absolute -bottom-8 -right-2 font-display text-[170px] font-black leading-none transition-colors duration-500 ${on ? "text-white/[0.09]" : "text-[#eef4f9]"}`}
                >
                  0{i + 1}
                </motion.span>

                <div className="relative flex items-center justify-between">
                  <motion.span
                    animate={{ rotate: on ? -8 : 0, scale: on ? 1.06 : 1 }}
                    transition={{ type: "spring", stiffness: 300, damping: 18 }}
                    className={`grid h-14 w-14 place-items-center rounded-[18px] text-brand-800 transition-colors duration-500 ${on ? "bg-white" : "bg-sky-100"}`}
                  >
                    <Icon className="h-6 w-6" strokeWidth={1.9} />
                  </motion.span>
                  <span className={`font-display text-[0.8rem] font-bold transition-colors duration-500 ${on ? "text-sky-100" : "text-mute"}`}>
                    0{i + 1} / 0{values.length}
                  </span>
                </div>

                <h3 className={`relative mt-auto pt-10 font-display text-[1.6rem] font-extrabold tracking-[-0.01em] transition-colors duration-500 ${on ? "text-white" : "text-ink"}`}>
                  {v.title}
                </h3>
                <p className={`relative mt-2.5 text-[0.95rem] leading-relaxed transition-colors duration-500 ${on ? "text-sky-100" : "text-mute"}`}>{v.text}</p>

                {/* Shiriti i kohës: mbushet derisa kalon te karta tjetër */}
                <span aria-hidden className={`relative mt-6 block h-[3px] overflow-hidden rounded-full transition-colors duration-500 ${on ? "bg-white/20" : "bg-line"}`}>
                  {on && (
                    <span
                      key={`${i}-${active}`}
                      className={`block h-full rounded-full bg-sky ${paused || reduce ? "w-full" : "values-progress"}`}
                      style={paused || reduce ? undefined : { animationDuration: `${STEP}ms`, animationPlayState: running ? "running" : "paused" }}
                    />
                  )}
                </span>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Mobile: karusel me rrëshqitje dhe shigjeta ---------------- */
function MobileCarousel({ values }: { values: ValueItem[] }) {
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const last = values.length - 1;

  const onScroll = () => {
    const el = track.current;
    if (!el) return;
    const card = el.firstElementChild as HTMLElement | null;
    if (!card) return;
    const step = card.offsetWidth + 12;
    setActive(Math.max(0, Math.min(last, Math.round(el.scrollLeft / step))));
  };

  const go = (i: number) => {
    const el = track.current;
    const card = el?.children[Math.max(0, Math.min(last, i))] as HTMLElement | undefined;
    if (el && card) el.scrollTo({ left: card.offsetLeft - el.offsetLeft - 20, behavior: "smooth" });
  };

  return (
    <div className="mt-8 sm:hidden">
      <div
        ref={track}
        onScroll={onScroll}
        aria-roledescription="karusel"
        className="-mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-5 px-5 pb-10 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {values.map((v, i) => {
          const Icon = ICONS[v.icon];
          const on = active === i;
          return (
            <article
              key={v.title}
              aria-label={`${i + 1} nga ${values.length}: ${v.title}`}
              className={`relative flex h-[340px] w-[min(300px,80vw)] shrink-0 snap-start flex-col overflow-hidden rounded-[28px] p-[26px] shadow-[0_24px_50px_-30px_rgba(10,34,56,0.35)] transition-colors duration-500 ${on ? "bg-gradient-to-br from-brand-700 via-brand-800 to-navy-800" : "bg-white"}`}
            >
              <span aria-hidden className={`pointer-events-none absolute -bottom-8 -right-1.5 font-display text-[150px] font-black leading-none transition-colors duration-500 ${on ? "text-white/[0.09]" : "text-[#eef4f9]"}`}>
                0{i + 1}
              </span>
              <div className="relative flex items-center justify-between">
                <span className={`grid h-14 w-14 place-items-center rounded-[18px] text-brand-800 transition duration-500 ${on ? "-rotate-[8deg] bg-white" : "bg-sky-100"}`}>
                  <Icon className="h-6 w-6" strokeWidth={1.9} />
                </span>
                <span className={`font-display text-[0.8rem] font-bold transition-colors duration-500 ${on ? "text-sky-100" : "text-mute"}`}>
                  0{i + 1} / 0{values.length}
                </span>
              </div>
              <h3 className={`relative mt-auto font-display text-[1.6rem] font-extrabold tracking-[-0.01em] transition-colors duration-500 ${on ? "text-white" : "text-ink"}`}>{v.title}</h3>
              <p className={`relative mt-2.5 text-[0.95rem] leading-relaxed transition-colors duration-500 ${on ? "text-sky-100" : "text-mute"}`}>{v.text}</p>
              <span aria-hidden className={`relative mt-6 block h-[3px] overflow-hidden rounded-full transition-colors duration-500 ${on ? "bg-white/20" : "bg-line"}`}>
                <span className={`block h-full rounded-full bg-sky transition-[width] duration-500 ${on ? "w-full" : "w-0"}`} />
              </span>
            </article>
          );
        })}
      </div>

      <div className="flex items-center gap-3">
        <button type="button" aria-label="Vlera e mëparshme" onClick={() => go(active - 1)} disabled={active === 0} className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-line bg-white text-brand-800 transition disabled:opacity-40">
          <ArrowLeft className="h-5 w-5" />
        </button>
        <div className="grid flex-1 grid-cols-4 gap-1.5">
          {values.map((v, i) => (
            <button key={v.title} type="button" aria-label={`Shfaq ${v.title}`} aria-current={active === i ? "true" : undefined} onClick={() => go(i)} className="flex h-11 items-center">
              <span className={`block h-1 w-full rounded-full transition-colors duration-300 ${active === i ? "bg-brand-700" : "bg-line"}`} />
            </button>
          ))}
        </div>
        <button type="button" aria-label="Vlera tjetër" onClick={() => go(active + 1)} disabled={active === last} className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-brand-700 text-white transition disabled:opacity-40">
          <ArrowRight className="h-5 w-5" />
        </button>
      </div>
      <p className="mt-2.5 text-center text-[0.82rem] text-mute">Rrëshqit ose prek shigjetat</p>
    </div>
  );
}
