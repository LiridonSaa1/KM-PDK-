"use client";
import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Minus, Plus } from "lucide-react";
import { program as defaultProgram } from "@/content/site";

type ProgramItem = { icon: string; t: string; short: string; s: string; tags: readonly string[] };
import { ICONS } from "@/lib/icons";
import { Reveal, SectionHead } from "./ui";

const pad = (k: number) => String(k + 1).padStart(2, "0");

/* ---------------- Programi im: panele që zgjerohen ----------------
   Në kompjuter temat qëndrojnë krah për krah; ajo që klikohet zgjerohet,
   të tjerat ngushtohen. Në telefon panelet renditen njëri nën tjetrin. */
export default function Program({ program = defaultProgram as readonly ProgramItem[] }: { program?: readonly ProgramItem[] }) {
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
        <SectionHead skyAccent n="04" eyebrow="Programi im" title="Shtatë fusha" accent="strategjike." lead="Fushat ku përqendrohet puna ime në Kuvend. Zgjidhni një fushë për të parë çka përfshin." />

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
                      <div className="flex items-center gap-4 pr-14 lg:pr-0">
                        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-sky text-brand-800"><Icon className="h-6 w-6" /></span>
                        <div>
                          <span className="font-display text-[0.8rem] font-bold text-brand-800">Fusha {pad(k)} / {total}</span>
                          <h3 id={`tema-${k}-titulli`} className="font-display text-[clamp(1.5rem,2.6vw,2rem)] font-extrabold leading-tight tracking-tight">{p.t}</h3>
                        </div>
                      </div>

                      <p className="max-w-2xl text-lg leading-relaxed text-ink md:text-xl">{p.s}</p>

                      <div className="mt-auto flex flex-col gap-3">
                        <small className="text-[0.72rem] font-bold uppercase tracking-[0.14em] text-mute">Çka përfshin</small>
                        <ul className="flex flex-wrap gap-2">
                          {p.tags.map((tag) => (
                            <li key={tag} className="rounded-full border border-line bg-white px-4 py-2 text-[0.92rem] font-medium text-ink">{tag}</li>
                          ))}
                        </ul>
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
                    <span className="flex-1 py-3 font-display text-[1.05rem] font-bold leading-snug lg:flex-none lg:whitespace-nowrap lg:py-0 lg:rotate-180 lg:[writing-mode:vertical-rl]"><span className="lg:hidden">{p.t}</span><span className="hidden lg:inline">{p.short}</span></span>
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
