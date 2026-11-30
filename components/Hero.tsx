"use client";
import { useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import { ArrowDown, ArrowRight, Play, X } from "lucide-react";
import { heroStats, media, person, villages } from "@/content/site";

const ease = [0.2, 0.8, 0.2, 1] as const;

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yImg = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const yTxt = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const [video, setVideo] = useState(false);

  return (
    <section id="ballina" ref={ref} className="grain relative overflow-hidden bg-navy-900 text-white">
      {/* Sfondi: aurora + rrjeta */}
      <div aria-hidden className="absolute inset-0">
        <div className="absolute -left-[10%] -top-[20%] h-[70vmax] w-[70vmax] animate-aurora rounded-full bg-[radial-gradient(closest-side,rgba(46,150,210,0.55),transparent)] blur-2xl" />
        <div className="absolute -bottom-[30%] right-[-15%] h-[65vmax] w-[65vmax] animate-aurora rounded-full bg-[radial-gradient(closest-side,rgba(135,206,235,0.35),transparent)] blur-2xl [animation-delay:-9s]" />
        <div className="grid-lines absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-navy-900 to-transparent" />
      </div>

      <div className="container-x relative grid min-h-[100svh] items-center gap-12 pb-28 pt-32 lg:grid-cols-[1.1fr_0.9fr] lg:pb-32">
        <motion.div style={{ y: yTxt }}>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease }} className="mb-8 inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/[0.06] py-1.5 pl-1.5 pr-4 backdrop-blur">
            <span className="rounded-full bg-white px-3 py-1 font-display text-[0.7rem] font-black tracking-wider text-brand-700">PDK</span>
            <span className="text-[0.82rem] text-white/80">{person.party}</span>
          </motion.div>

          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.15, duration: 0.8 }} className="mb-5 font-display text-[0.78rem] font-bold uppercase tracking-[0.32em] text-sky">
            {person.tagline}
          </motion.p>

          <h1 className="font-display text-[clamp(2.7rem,7.4vw,5.9rem)] font-black uppercase leading-[0.95] tracking-[-0.03em]">
            {person.headline.map((line, i) => (
              <span key={line} className="block overflow-hidden pb-[0.06em]">
                <motion.span initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ delay: 0.25 + i * 0.12, duration: 0.9, ease }} className={`block ${i === person.headline.length - 1 ? "text-gradient" : ""}`}>
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7, duration: 0.8, ease }} className="mt-8 max-w-xl text-lg leading-relaxed text-white/70 md:text-xl">
            {person.intro}
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.85, duration: 0.8, ease }} className="mt-10 flex flex-wrap gap-3">
            <a href="#per-mua" className="group inline-flex items-center gap-3 rounded-full bg-sky px-7 py-4 font-display text-[0.78rem] font-bold uppercase tracking-[0.14em] text-navy shadow-[0_20px_50px_-15px_rgba(135,206,235,0.6)] transition hover:-translate-y-0.5 hover:bg-white">
              Mëso më shumë <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a href="#programi" className="inline-flex items-center gap-3 rounded-full border border-white/25 px-7 py-4 font-display text-[0.78rem] font-bold uppercase tracking-[0.14em] text-white transition hover:border-white hover:bg-white hover:text-navy">
              Programi im
            </a>
          </motion.div>

          <motion.dl initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.05, duration: 0.8 }} className="mt-14 grid max-w-lg grid-cols-3 divide-x divide-white/10 border-t border-white/10 pt-6">
            {heroStats.map((s) => (
              <div key={s.label} className="px-4 first:pl-0">
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-display text-2xl font-black text-white md:text-3xl">{s.value}</dd>
                <dd className="mt-1 text-[0.72rem] uppercase tracking-[0.12em] text-white/50">{s.label}</dd>
              </div>
            ))}
          </motion.dl>
        </motion.div>

        {/* Portreti */}
        <motion.div style={{ y: yImg }} initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.3, duration: 1.1, ease }} className="relative mx-auto w-full max-w-[460px]">
          <div aria-hidden className="absolute left-1/2 top-[42%] -z-0 aspect-square w-[130%] -translate-x-1/2 -translate-y-1/2">
            {[0, 1, 2].map((i) => <div key={i} className="absolute rounded-full border border-white/[0.08]" style={{ inset: `${i * 12}%` }} />)}
          </div>
          <div className="relative aspect-[4/5] overflow-hidden rounded-t-[999px] rounded-b-[32px] bg-gradient-to-b from-brand via-brand-800 to-navy-800 shadow-[0_50px_100px_-30px_rgba(0,0,0,0.7)] ring-1 ring-white/15">
            <div aria-hidden className="absolute inset-x-[-20%] bottom-[-25%] h-3/4 bg-[radial-gradient(closest-side,rgba(135,206,235,0.5),transparent)]" />
            {media.portrait ? (
              <Image src={media.portrait} alt={`${person.firstName} ${person.lastName}, ${person.title}`} fill priority sizes="(max-width:1024px) 90vw, 460px" className="object-cover object-top" />
            ) : (
              <div className="absolute inset-0 grid place-items-center text-center text-sm text-white/60">Foto portret<br />PNG pa sfond · 900×1100 px</div>
            )}
          </div>

          <motion.button onClick={() => setVideo(true)} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.1, duration: 0.7 }} className="group absolute right-2 top-[18%] flex items-center gap-3 rounded-full border border-white/20 bg-white/10 py-2 pl-2 pr-5 text-left backdrop-blur-xl transition hover:bg-white/20 sm:-right-8" aria-label="Shiko videon: Pse kandidoj">
            <span className="relative grid h-12 w-12 place-items-center rounded-full bg-sky text-navy">
              <span className="absolute inset-0 animate-ping-slow rounded-full border-2 border-sky" />
              <Play className="ml-0.5 h-4 w-4 fill-navy" />
            </span>
            <span><b className="block font-display text-[0.74rem] font-bold uppercase tracking-[0.12em]">Pse kandidoj</b><small className="text-xs text-white/60">Video · 0:45</small></span>
          </motion.button>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.25, duration: 0.7 }} className="absolute left-2 bottom-8 rounded-2xl bg-white p-4 pr-6 text-ink shadow-2xl sm:-left-10">
            <span className="absolute inset-y-4 left-0 w-1 rounded-r bg-brand" />
            <b className="block font-display text-lg font-medium">{person.firstName} <strong className="font-black tracking-wide">{person.lastName.toUpperCase()}</strong></b>
            <span className="text-[0.8rem] font-semibold text-brand-700">{person.title}</span>
          </motion.div>
        </motion.div>
      </div>

      {/* Shiriti i fshatrave */}
      <div className="relative border-y border-white/10 bg-white/[0.03] py-4">
        <div className="flex w-max animate-marquee gap-10 whitespace-nowrap font-display text-sm font-bold uppercase tracking-[0.2em] text-white/40">
          {[...villages, ...villages].filter((v) => !v.startsWith("Tjetër")).map((v, i) => (
            <span key={i} className="flex items-center gap-10">{v.replace(" (qyteti)", "")}<span className="h-1.5 w-1.5 rounded-full bg-sky/60" /></span>
          ))}
        </div>
      </div>

      <a href="#vlerat" aria-label="Zbrit poshtë" className="absolute bottom-24 left-1/2 hidden -translate-x-1/2 text-white/40 transition hover:text-white lg:block"><ArrowDown className="h-5 w-5 animate-bounce" /></a>

      <AnimatePresence>
        {video && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[100] grid place-items-center bg-navy-900/90 p-5 backdrop-blur" onClick={() => setVideo(false)} role="dialog" aria-label="Video: Pse kandidoj">
            <motion.div initial={{ scale: 0.92 }} animate={{ scale: 1 }} exit={{ scale: 0.95 }} onClick={(e) => e.stopPropagation()} className="relative aspect-[9/16] max-h-[86vh] w-[min(420px,100%)] overflow-hidden rounded-3xl bg-black">
              {media.heroVideo ? (
                /\.mp4($|\?)/.test(media.heroVideo)
                  ? <video src={media.heroVideo} controls autoPlay playsInline className="h-full w-full object-cover" />
                  : <iframe src={`${media.heroVideo}?autoplay=1`} allow="autoplay; fullscreen" allowFullScreen title="Pse kandidoj" className="h-full w-full" />
              ) : <div className="grid h-full place-items-center p-8 text-center text-white/60">Vendosni videon "Pse kandidoj" te <code>media.heroVideo</code> në content/site.ts</div>}
            </motion.div>
            <button onClick={() => setVideo(false)} aria-label="Mbyll" className="absolute right-5 top-5 grid h-12 w-12 place-items-center rounded-full bg-white text-navy"><X /></button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
