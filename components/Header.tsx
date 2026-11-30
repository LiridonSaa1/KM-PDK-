"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { nav, person } from "@/content/site";
import { socials, waLink } from "@/lib/links";
import { Social } from "./ui";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#ballina");
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive("#" + e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    nav.forEach((n) => { const el = document.querySelector(n.href); if (el) io.observe(el); });
    return () => { window.removeEventListener("scroll", onScroll); io.disconnect(); };
  }, []);

  useEffect(() => { document.body.style.overflow = open ? "hidden" : ""; }, [open]);

  const light = scrolled || open;
  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${light ? "bg-white/85 shadow-[0_1px_0_rgba(10,34,56,0.08),0_12px_40px_-20px_rgba(10,34,56,0.25)] backdrop-blur-xl backdrop-saturate-150" : "bg-transparent"}`}>
        <div className="container-x flex h-[72px] items-center justify-between gap-6">
          <a href="#ballina" className="group flex items-center gap-3" aria-label={`${person.firstName} ${person.lastName} – Ballina`}>
            <span className="relative grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-brand to-navy-800 font-display text-[0.85rem] font-black text-white shadow-lg shadow-brand/30 transition-transform group-hover:rotate-[-6deg]">
              KM
              <span className="absolute -bottom-1 -right-1 h-3 w-3 rounded-[4px] border-2 border-white bg-sky" />
            </span>
            <span className="leading-none">
              <b className={`block whitespace-nowrap font-display text-[0.92rem] font-extrabold tracking-[0.14em] transition-colors ${light ? "text-navy" : "text-white"}`}>KOSOVARE MURSELI</b>
              <small className={`mt-1 block text-[0.62rem] font-semibold uppercase tracking-[0.18em] ${light ? "text-brand-700" : "text-sky"}`}>{person.short}</small>
            </span>
          </a>

          <nav aria-label="Menyja kryesore" className="hidden xl:block">
            <ul className={`flex items-center gap-1 rounded-full p-1 transition-colors ${light ? "bg-sky-50" : "bg-white/[0.06] ring-1 ring-white/10"}`}>
              {nav.map((n) => {
                const on = active === n.href;
                return (
                  <li key={n.href} className="relative">
                    {on && <motion.span layoutId="nav-pill" className={`absolute inset-0 rounded-full ${light ? "bg-white shadow-sm" : "bg-white/15"}`} transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
                    <a href={n.href} className={`relative block whitespace-nowrap rounded-full px-4 py-2 font-display text-[0.72rem] font-bold uppercase tracking-[0.12em] transition-colors ${light ? (on ? "text-brand-700" : "text-navy/70 hover:text-navy") : on ? "text-white" : "text-white/70 hover:text-white"}`}>{n.label}</a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <a href="#kontakti" className="hidden items-center gap-2 rounded-full bg-brand px-5 py-3 font-display text-[0.72rem] font-bold uppercase tracking-[0.12em] text-white shadow-lg shadow-brand/30 transition hover:-translate-y-0.5 hover:bg-brand-600 sm:inline-flex">
              Bashkëbisedo <span aria-hidden>♡</span>
            </a>
            <button onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? "Mbyll menynë" : "Hap menynë"} className={`grid h-11 w-11 place-items-center rounded-xl transition xl:hidden ${light ? "bg-sky-50 text-navy" : "bg-white/10 text-white ring-1 ring-white/15"}`}>
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
        <motion.div style={{ scaleX: progress }} className="absolute inset-x-0 bottom-0 h-[2px] origin-left bg-gradient-to-r from-sky via-brand to-brand-700" />
      </header>

      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[45] bg-white pt-[72px] xl:hidden">
            <nav className="container-x flex h-full flex-col overflow-y-auto pb-10 pt-6" aria-label="Menyja në celular">
              <ul>
                {nav.map((n, i) => (
                  <motion.li key={n.href} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.04 * i }}>
                    <a href={n.href} onClick={() => setOpen(false)} className={`flex items-center justify-between border-b border-line py-4 font-display text-2xl font-extrabold tracking-tight ${active === n.href ? "text-brand" : "text-navy"}`}>
                      {n.label}<ArrowUpRight className="h-5 w-5 opacity-40" />
                    </a>
                  </motion.li>
                ))}
              </ul>
              <div className="mt-auto space-y-4 pt-8">
                <a href={waLink()} onClick={() => setOpen(false)} className="flex items-center justify-center gap-2 rounded-2xl bg-[#25d366] py-4 font-display text-sm font-bold uppercase tracking-wider text-white">
                  <Social kind="whatsapp" className="h-5 w-5" /> Shkruaj në WhatsApp
                </a>
                <div className="flex justify-center gap-3">
                  {socials.map((s) => (
                    <a key={s.k} href={s.href} aria-label={s.label} className="grid h-12 w-12 place-items-center rounded-xl bg-navy text-white"><Social kind={s.k} className="h-5 w-5" /></a>
                  ))}
                </div>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
