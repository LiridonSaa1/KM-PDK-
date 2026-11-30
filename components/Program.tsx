"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { AlertTriangle, CalendarClock, CheckCircle2, Lightbulb } from "lucide-react";
import { program } from "@/content/site";
import { ICONS } from "@/lib/icons";
import { Reveal, Sample, SectionHead } from "./ui";

export default function Program() {
  const [i, setI] = useState(0);
  const p = program[i];
  const Icon = ICONS[p.icon];

  return (
    <section id="programi" className="bg-white py-24 md:py-32">
      <div className="container-x">
        <SectionHead n="04" eyebrow="Programi im" title="Gjashtë premtime." accent="Gjashtë afate." lead="Për secilën temë: problemi, zgjidhja dhe afati. Më mbani përgjegjëse për çdo rresht." />

        <div className="grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[360px_minmax(0,1fr)]">
          <Reveal>
            <div role="tablist" aria-label="Temat e programit" className="-mx-5 flex snap-x gap-2 overflow-x-auto px-5 pb-2 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0">
              {program.map((t, k) => {
                const TIcon = ICONS[t.icon];
                const on = k === i;
                return (
                  <button key={t.t} role="tab" aria-selected={on} onClick={() => setI(k)} className={`group relative flex shrink-0 snap-start items-center gap-4 rounded-2xl p-4 text-left transition lg:w-full ${on ? "bg-navy text-white shadow-xl shadow-navy/20" : "bg-paper hover:bg-sky-50"}`}>
                    <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl transition ${on ? "bg-sky text-navy" : "bg-white text-brand-700 ring-1 ring-line"}`}><TIcon className="h-5 w-5" /></span>
                    <span className="pr-4">
                      <small className={`block font-display text-[0.66rem] font-bold tracking-[0.16em] ${on ? "text-sky" : "text-ink/35"}`}>0{k + 1}</small>
                      <b className="whitespace-nowrap font-display text-[0.95rem] font-bold">{t.t}</b>
                    </span>
                    {on && <motion.span layoutId="prog-bar" className="absolute right-3 hidden h-8 w-1 rounded-full bg-sky lg:block" />}
                  </button>
                );
              })}
            </div>
          </Reveal>

          <Reveal delay={0.1} className="relative min-h-[460px] overflow-hidden rounded-[2rem] border border-line bg-paper">
            <Sample on={"sample" in p && p.sample} />
            <AnimatePresence mode="wait">
              <motion.div key={p.t} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.35 }} className="relative grid h-full gap-8 p-7 md:p-10 xl:grid-cols-[1.2fr_1fr]">
                <Icon aria-hidden className="pointer-events-none absolute -bottom-10 -right-10 h-64 w-64 text-brand/[0.06]" strokeWidth={1} />
                <div className="relative">
                  <span className="font-display text-[0.7rem] font-bold uppercase tracking-[0.2em] text-brand-700">Tema 0{i + 1} / 0{program.length}</span>
                  <h3 className="mt-3 font-display text-3xl font-extrabold tracking-tight md:text-4xl">{p.t}</h3>
                  <div className="mt-8 space-y-4">
                    <div className="flex gap-4 rounded-2xl bg-white p-5 ring-1 ring-red-100">
                      <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-red-500" />
                      <div><small className="font-display text-[0.66rem] font-extrabold uppercase tracking-[0.18em] text-red-600">Problemi</small><p className="mt-1 leading-relaxed">{p.p}</p></div>
                    </div>
                    <div className="flex gap-4 rounded-2xl bg-white p-5 ring-1 ring-sky/60">
                      <Lightbulb className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
                      <div><small className="font-display text-[0.66rem] font-extrabold uppercase tracking-[0.18em] text-brand-700">Zgjidhja</small><p className="mt-1 leading-relaxed">{p.s}</p></div>
                    </div>
                  </div>
                </div>
                <div className="relative flex flex-col rounded-2xl bg-navy p-6 text-white md:p-7">
                  <small className="font-display text-[0.66rem] font-bold uppercase tracking-[0.18em] text-sky">Hapat</small>
                  <ol className="mt-5 space-y-4">
                    {p.steps.map((s, k) => (
                      <motion.li key={s} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 + k * 0.08 }} className="flex gap-3">
                        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-sky" />
                        <span className="text-white/85">{s}</span>
                      </motion.li>
                    ))}
                  </ol>
                  <div className="mt-auto flex items-center gap-3 border-t border-white/10 pt-5">
                    <CalendarClock className="h-5 w-5 text-sky" />
                    <span className="text-sm text-white/60">Afati</span>
                    <b className="ml-auto font-display">{p.d}</b>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
