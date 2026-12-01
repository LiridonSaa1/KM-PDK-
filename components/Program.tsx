"use client";
import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { CalendarClock, Minus, Plus } from "lucide-react";
import { program } from "@/content/site";
import { ICONS } from "@/lib/icons";
import { Reveal, Sample, SectionHead } from "./ui";

const pad = (k: number) => String(k + 1).padStart(2, "0");

/* ---------------- Programi im: panele që zgjerohen ----------------
   Në kompjuter temat qëndrojnë krah për krah; ajo që klikohet zgjerohet,
   të tjerat ngushtohen. Në telefon panelet renditen njëri nën tjetrin. */
export default function Program() {
  /* Në kompjuter një temë është gjithnjë e hapur (e para si fillim).
     Në telefon të gjitha nisin të mbyllura dhe tema e hapur mund të mbyllet. */
  const [picked, setPicked] = useState<number | null>(null);
  const [isLg, setIsLg] = useState(true);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const sync = () => setIsLg(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);
  const i = isLg ? (picked ?? 0) : picked;
  const setI = (k: number | null) => setPicked(k);
  const reduce = useReducedMotion();
  const total = pad(program.length - 1);

  return (
    <section id="programi" className="bg-white py-24 md:py-32">
      <div className="container-x">
        <SectionHead skyAccent n="04" eyebrow="Programi im" title="Gjashtë premtime." accent="Gjashtë afate." lead="Zgjidhni një temë: problemi, zgjidhja, hapat dhe afati. Më mbani përgjegjëse për çdo rresht." />

        <Reveal className="flex flex-col gap-2.5 lg:min-h-[520px] lg:flex-row">
          {program.map((p, k) => {
            const Icon = ICONS[p.icon];
            const on = k === i;
            return (
              <div
                key={p.t}
                className={`min-w-0 transition-[flex-grow] duration-500 ease-[cubic-bezier(.2,.8,.2,1)] lg:basis-0 ${on ? "lg:grow-[10]" : "lg:grow"}`}
              >
                {on ? (
                  <article
                    id={`tema-${k}`}
                    aria-labelledby={`tema-${k}-titulli`}
                    className="relative flex h-full flex-col gap-6 rounded-[1.4rem] border border-line bg-paper p-6 text-brand-800 md:p-9"
                  >
                    <Sample on={"sample" in p && p.sample} />
                    <button
                      type="button"
                      onClick={() => setI(null)}
                      aria-expanded
                      aria-controls={`tema-${k}`}
                      aria-label={`Mbyll temën ${p.t}`}
                      className="absolute right-4 top-10 z-10 grid h-10 w-10 place-items-center rounded-full border border-line bg-white text-brand-800 lg:hidden"
                    >
                      <Minus aria-hidden className="h-4 w-4" />
                    </button>
                    <motion.div
                      key={p.t}
                      initial={reduce ? false : { opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.35, delay: reduce ? 0 : 0.2 }}
                      className="flex h-full flex-col gap-6"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-4 pr-20">
                        <div className="flex items-center gap-4">
                          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-sky text-brand-800"><Icon className="h-6 w-6" /></span>
                          <div>
                            <span className="font-display text-[0.8rem] font-bold text-brand-800">Tema {pad(k)} / {total}</span>
                            <h3 id={`tema-${k}-titulli`} className="font-display text-[clamp(1.5rem,2.6vw,2rem)] font-extrabold leading-tight tracking-tight">{p.t}</h3>
                          </div>
                        </div>
                        <span className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-brand-800 px-4 py-2 font-display text-[0.8rem] font-bold text-white">
                          <CalendarClock aria-hidden className="h-4 w-4 text-sky" />
                          {p.d}
                        </span>
                      </div>

                      <div className="grid gap-3 sm:grid-cols-2">
                        <div className="rounded-2xl bg-[#fdf1e7] p-5">
                          <small className="text-[0.72rem] font-bold uppercase tracking-[0.14em] text-[#9a4708]">Problemi</small>
                          <p className="mt-2 leading-relaxed text-ink">{p.p}</p>
                        </div>
                        <div className="rounded-2xl bg-sky-100 p-5">
                          <small className="text-[0.72rem] font-bold uppercase tracking-[0.14em] text-brand-800">Zgjidhja</small>
                          <p className="mt-2 leading-relaxed text-ink">{p.s}</p>
                        </div>
                      </div>

                      <div className="mt-auto flex flex-col gap-3">
                        <small className="text-[0.72rem] font-bold uppercase tracking-[0.14em] text-mute">Hapat</small>
                        <ol className="grid gap-2.5 sm:grid-cols-3">
                          {p.steps.map((s, j) => (
                            <li key={s} className="flex items-start gap-3 rounded-2xl border border-line bg-white p-3.5">
                              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-sky font-display text-xs font-extrabold text-brand-800">{j + 1}</span>
                              <span className="text-[0.92rem] font-medium leading-snug">{s}</span>
                            </li>
                          ))}
                        </ol>
                      </div>
                    </motion.div>
                  </article>
                ) : (
                  <button
                    type="button"
                    onClick={() => setI(k)}
                    aria-expanded={false}
                    aria-controls={`tema-${k}`}
                    className="group flex h-full min-h-[72px] w-full items-center gap-4 rounded-[1.4rem] bg-brand-800 px-5 text-left text-white transition hover:brightness-110 lg:flex-col lg:justify-between lg:px-0 lg:py-6"
                  >
                    <span className="font-display text-sm font-extrabold text-sky">{pad(k)}</span>
                    <Icon aria-hidden className="h-5 w-5 text-sky lg:order-last lg:hidden" />
                    <span className="flex-1 whitespace-nowrap font-display text-[1.05rem] font-bold lg:flex-none lg:rotate-180 lg:[writing-mode:vertical-rl]">{p.t}</span>
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-white/20 transition group-hover:border-white/50">
                      <Plus aria-hidden className="h-3.5 w-3.5" />
                    </span>
                  </button>
                )}
              </div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
