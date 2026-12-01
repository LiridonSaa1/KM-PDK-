"use client";
import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Play, X } from "lucide-react";
import { media, person } from "@/content/site";

const ease = [0.2, 0.8, 0.2, 1] as const;

export default function Hero() {
  const [video, setVideo] = useState(false);

  return (
    <section id="ballina" className="bg-paper pt-[88px] text-white">
      {/* Mobile: portreti lart, teksti poshtë */}
      <div className="relative overflow-hidden bg-brand-800 lg:hidden">
        <div aria-hidden className="absolute left-1/2 top-[250px] aspect-square w-[560px] -translate-x-1/2 rounded-full bg-white/10" />
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-[72px] select-none whitespace-nowrap text-center font-display text-[190px] font-black leading-none tracking-[-0.04em]">
          <div className="pdk-word">
            {["P", "D", "K"].map((l, i) => (
              <motion.span
                key={l}
                initial={{ opacity: 0, y: "55%", scale: 0.9, filter: "blur(14px)" }}
                animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
                transition={{ delay: 0.5 + i * 0.15, duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
                className="pdk-letter inline-block"
                style={{ animationDelay: `${1.8 + i * 0.12}s` }}
              >
                {l}
              </motion.span>
            ))}
          </div>
        </div>

        <motion.span initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease }} className="absolute left-5 top-5 z-20 inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-2 text-[0.78rem] font-semibold">
          <span className="h-[7px] w-[7px] rounded-full bg-sky" /> PDK · {person.party}
        </motion.span>

        {media.portrait ? (
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 1, ease }} className="relative mx-auto mt-14 h-[470px] w-full max-w-[420px]">
            <Image src={media.portrait} alt={`${person.firstName} ${person.lastName}, ${person.title}`} fill priority sizes="(max-width:1024px) 100vw, 420px" className="object-contain object-bottom" />
          </motion.div>
        ) : (
          <div className="mt-14 grid h-[470px] place-items-center text-center text-sm text-white/60">Foto portret<br />PNG pa sfond · 900×1100 px</div>
        )}
        <div aria-hidden className="absolute inset-x-0 bottom-0 top-[330px]" style={{ background: "linear-gradient(to bottom, rgb(21 90 132 / 0) 0px, rgb(21 90 132 / 0.85) 120px, #155a84 220px)" }} />

        <div className="relative z-10 -mt-6 flex flex-col gap-[18px] px-5 pb-8">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.8, ease }} className="font-display text-[clamp(1.75rem,8.4vw,2.6rem)] font-extrabold leading-[1.05] tracking-[-0.02em]">
            {person.headline.slice(0, -1).join(" ")}
            <br />
            <span className="text-sky">{person.headline.at(-1)}</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, duration: 0.8, ease }} className="text-[0.97rem] leading-[1.55] text-sky-100">
            {person.intro}
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, duration: 0.8, ease }} className="grid grid-cols-2 gap-2.5">
            <a href="#per-mua" className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-white text-[0.94rem] font-semibold text-navy transition active:bg-sky-100">
              Mëso më shumë <ArrowRight className="h-4 w-4" />
            </a>
            <button type="button" onClick={() => setVideo(true)} className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full border border-white/50 text-[0.94rem] font-semibold text-white transition active:bg-white/10">
              <Play className="h-3.5 w-3.5 fill-white" /> Pse kandidoj
            </button>
          </motion.div>
        </div>
      </div>

      <div className="container-x hidden lg:block">
        {/* Paneli blu */}
        <div className="relative grid overflow-hidden rounded-[28px] bg-brand-800 lg:min-h-[600px] lg:grid-cols-[1.05fr_0.95fr] lg:rounded-[32px]">
          <div className="relative z-10 flex flex-col justify-center gap-7 px-6 pb-4 pt-12 sm:px-10 lg:py-20 lg:pl-14 lg:pr-0">
            <motion.span initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease }} className="self-start rounded-full bg-white/15 px-4 py-2 text-[0.82rem] font-semibold">
              PDK · {person.party}
            </motion.span>

            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.8, ease }} className="max-w-[13ch] font-display text-[clamp(2.6rem,5.4vw,4.6rem)] font-extrabold leading-[1.04] tracking-[-0.02em]">
              {person.headline.join(" ")}
            </motion.h1>

            <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, duration: 0.8, ease }} className="max-w-[30rem] text-lg leading-relaxed text-sky-100">
              {person.intro}
            </motion.p>

            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, duration: 0.8, ease }} className="flex flex-wrap gap-3">
              <a href="#per-mua" className="group inline-flex min-h-[52px] items-center gap-2.5 rounded-full bg-white px-7 font-semibold text-navy transition hover:-translate-y-0.5 hover:bg-sky-100">
                Mëso më shumë <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <button type="button" onClick={() => setVideo(true)} className="inline-flex min-h-[52px] items-center gap-2.5 rounded-full border border-white/50 px-6 font-semibold text-white transition hover:border-white hover:bg-white/10">
                <Play className="h-3.5 w-3.5 fill-white" /> Pse kandidoj
              </button>
            </motion.div>
          </div>

          {/* Portreti */}
          <div className="relative min-h-[420px] sm:min-h-[520px] lg:min-h-0">
            <div aria-hidden className="absolute bottom-[-30%] left-1/2 aspect-square w-[120%] -translate-x-1/2 rounded-full bg-white/[0.12]" />
            {/* "PDK" që del pas fotos */}
            <div aria-hidden className="pointer-events-none absolute left-1/2 top-4 -translate-x-1/2 select-none whitespace-nowrap font-display text-[clamp(8rem,30vw,16.5rem)] font-black leading-none tracking-[-0.04em] lg:top-8">
              <div className="pdk-word">
                {["P", "D", "K"].map((l, i) => (
                  <motion.span
                    key={l}
                    initial={{ opacity: 0, y: "55%", scale: 0.9, filter: "blur(14px)" }}
                    animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
                    transition={{ delay: 0.7 + i * 0.15, duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
                    className="pdk-letter inline-block"
                    style={{ animationDelay: `${2 + i * 0.12}s` }}
                  >
                    {l}
                  </motion.span>
                ))}
              </div>
            </div>
            {media.portrait ? (
              <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 1, ease }} className="absolute inset-x-0 bottom-0 top-8">
                <Image src={media.portrait} alt={`${person.firstName} ${person.lastName}, ${person.title}`} fill priority sizes="(max-width:1024px) 90vw, 560px" className="object-contain object-bottom" />
              </motion.div>
            ) : (
              <div className="absolute inset-0 grid place-items-center text-center text-sm text-white/60">Foto portret<br />PNG pa sfond · 900×1100 px</div>
            )}
          </div>
        </div>

      </div>

      <AnimatePresence>
        {video && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[100] grid place-items-center bg-navy-900/90 p-5 backdrop-blur" onClick={() => setVideo(false)} role="dialog" aria-label="Video: Pse kandidoj">
            <motion.div initial={{ scale: 0.92 }} animate={{ scale: 1 }} exit={{ scale: 0.95 }} onClick={(e) => e.stopPropagation()} className="relative aspect-[9/16] max-h-[86vh] w-[min(420px,100%)] overflow-hidden rounded-3xl bg-black">
              {media.heroVideo ? (
                /\.mp4($|\?)/.test(media.heroVideo)
                  ? <video src={media.heroVideo} controls autoPlay playsInline className="h-full w-full object-cover" />
                  : <iframe src={`${media.heroVideo}?autoplay=1`} allow="autoplay; fullscreen" allowFullScreen title="Pse kandidoj" className="h-full w-full" />
              ) : <div className="grid h-full place-items-center p-8 text-center text-white/60">Vendosni videon &quot;Pse kandidoj&quot; te <code>media.heroVideo</code> në content/site.ts</div>}
            </motion.div>
            <button onClick={() => setVideo(false)} aria-label="Mbyll" className="absolute right-5 top-5 grid h-12 w-12 place-items-center rounded-full bg-white text-navy"><X /></button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
