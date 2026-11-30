"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, animate, motion, useInView } from "motion/react";
import { Play } from "lucide-react";
import { achievementStats, achievements, type AchievementKind } from "@/content/site";
import { Reveal, Sample, SectionHead } from "./ui";

const KINDS: { k: AchievementKind | "all"; label: string }[] = [
  { k: "all", label: "Të gjitha" }, { k: "nisme", label: "Nisma" }, { k: "pyetje", label: "Pyetje parlamentare" }, { k: "fjalim", label: "Fjalime" },
];
const BADGE: Record<AchievementKind, string> = { nisme: "bg-sky text-navy", pyetje: "bg-brand text-white", fjalim: "bg-white text-navy" };
const NAME: Record<AchievementKind, string> = { nisme: "Nismë", pyetje: "Pyetje parlamentare", fjalim: "Fjalim" };

function Counter({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [v, setV] = useState(0);
  useEffect(() => { if (inView) { const c = animate(0, to, { duration: 1.6, ease: [0.2, 0.8, 0.2, 1], onUpdate: (x) => setV(Math.round(x)) }); return () => c.stop(); } }, [inView, to]);
  return <span ref={ref}>{v}</span>;
}

export default function Achievements() {
  const [f, setF] = useState<AchievementKind | "all">("all");
  const list = achievements.filter((a) => f === "all" || a.k === f);
  return (
    <section id="arritjet" className="grain relative overflow-hidden bg-navy-900 py-24 text-white md:py-32">
      <div aria-hidden className="absolute -right-40 top-0 h-[600px] w-[600px] rounded-full bg-[radial-gradient(closest-side,rgba(46,150,210,0.35),transparent)] blur-2xl" />
      <div className="container-x relative">
        <SectionHead dark n="05" eyebrow="Arritjet" title="Çka kam bërë" accent="në Kuvend." lead="Nisma, pyetje parlamentare dhe fjalime, me video dhe dokumente." />

        <Reveal className="mb-12 grid grid-cols-2 overflow-hidden rounded-3xl border border-white/10 md:grid-cols-4">
          {achievementStats.map((s) => (
            <div key={s.label} className="border-white/10 p-6 text-center odd:border-r md:border-r md:last:border-r-0 [&:nth-child(-n+2)]:border-b md:[&:nth-child(-n+2)]:border-b-0">
              <b className="block font-display text-[clamp(2.2rem,4vw,3.2rem)] font-black leading-none"><Counter to={s.value} /></b>
              <span className="mt-2 block text-sm text-white/55">{s.label}</span>
            </div>
          ))}
        </Reveal>

        <div className="mb-8 flex flex-wrap gap-2" role="tablist">
          {KINDS.map((k) => (
            <button key={k.k} role="tab" aria-selected={f === k.k} onClick={() => setF(k.k)} className={`relative rounded-full px-5 py-2.5 font-display text-[0.72rem] font-bold uppercase tracking-[0.12em] transition ${f === k.k ? "text-navy" : "text-white/70 ring-1 ring-white/15 hover:text-white"}`}>
              {f === k.k && <motion.span layoutId="ach-pill" className="absolute inset-0 rounded-full bg-white" transition={{ type: "spring", stiffness: 400, damping: 34 }} />}
              <span className="relative">{k.label}</span>
            </button>
          ))}
        </div>

        <motion.div layout className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {list.map((a) => (
              <motion.article layout key={a.t} initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }} className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] transition hover:bg-white/[0.08]">
                <Sample on={a.sample} />
                <div className="relative aspect-video overflow-hidden bg-[radial-gradient(120%_100%_at_20%_0%,#2e96d2_0%,#0f3656_60%,#0a2238_100%)]">
                  {a.video ? <iframe src={a.video} title={a.t} loading="lazy" allowFullScreen className="absolute inset-0 h-full w-full" /> : (
                    <span className="absolute inset-0 grid place-items-center"><span className="grid h-16 w-16 place-items-center rounded-full bg-white/15 backdrop-blur transition group-hover:scale-110 group-hover:bg-sky group-hover:text-navy"><Play className="ml-1 h-6 w-6 fill-current" /></span></span>
                  )}
                </div>
                <div className="p-6">
                  <span className={`inline-block rounded-md px-2.5 py-1 font-display text-[0.62rem] font-extrabold uppercase tracking-[0.16em] ${BADGE[a.k]}`}>{NAME[a.k]}</span>
                  <h3 className="mt-4 font-display text-lg font-bold leading-snug">{a.t}</h3>
                  <p className="mt-2 text-sm text-white/60">{a.d}</p>
                  <small className="mt-4 block text-xs text-white/40">{a.date}</small>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
