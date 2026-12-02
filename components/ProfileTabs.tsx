"use client";
import { useEffect, useId, useState } from "react";
import { ChevronDown } from "lucide-react";
import { profile as defaultProfile } from "@/content/site";

type Row = { y: string; t: string; s: string; d: string; now?: boolean };
export type ProfileData = { intro: string; stats: { v: string; k: string }[]; work: Row[]; edu: Row[] };

type Tab = "work" | "edu";
const TABS: { id: Tab; label: string }[] = [
  { id: "work", label: "Përvoja" },
  { id: "edu", label: "Arsimi" },
];

/** Pjesa interaktive e "Profilit profesional": skedat dhe rreshtat që hapen.
    Nën lg: statistikat si karta mbi skedat, skedat në tërë gjerësinë, rreshtat si karta. */
export function ProfileTabs({ profile = defaultProfile as unknown as ProfileData }: { profile?: ProfileData }) {
  const [tab, setTab] = useState<Tab>("work");
  // Në mobile të gjitha rreshtat nisin të mbyllur; në desktop (lg) hapet i pari
  const [open, setOpen] = useState(-1);
  const uid = useId();
  const rows = profile[tab];

  const firstOpen = () => (window.matchMedia("(min-width: 1024px)").matches ? 0 : -1);

  useEffect(() => {
    setOpen(firstOpen());
  }, []);

  const pick = (t: Tab) => {
    setTab(t);
    setOpen(firstOpen());
  };

  const yearTag = (r: (typeof rows)[number], extra: string) =>
    "now" in r && r.now ? (
      <span className={`whitespace-nowrap rounded-full bg-brand-700 px-3 py-1 text-xs font-bold text-white ${extra}`}>{r.y}</span>
    ) : (
      <span className={`whitespace-nowrap text-sm font-semibold text-brand-700 ${extra}`}>{r.y}</span>
    );

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-24">
      <div className="flex flex-col gap-6">
        <p className="leading-relaxed text-mute">{profile.intro}</p>

        <div role="tablist" aria-label="Zgjidh kategorinë" className="order-2 grid grid-cols-2 gap-1 rounded-full border border-line bg-sky-50 p-1 lg:order-none lg:inline-flex lg:self-start">
          {TABS.map((t) => {
            const on = tab === t.id;
            return (
              <button
                key={t.id}
                role="tab"
                id={`${uid}-tab-${t.id}`}
                aria-selected={on}
                aria-controls={`${uid}-panel`}
                onClick={() => pick(t.id)}
                className={`min-h-11 rounded-full px-5 text-sm font-semibold transition-colors ${on ? "bg-navy text-white" : "text-navy hover:bg-white"}`}
              >
                {t.label} <span className="font-medium opacity-70">{profile[t.id].length}</span>
              </button>
            );
          })}
        </div>

        <div className="order-1 grid grid-cols-2 gap-2.5 lg:order-none lg:flex lg:gap-8 lg:border-t lg:border-line lg:pt-6">
          {profile.stats.map((s) => (
            <div key={s.v} className="rounded-[18px] border border-line bg-sky-50 p-4 lg:rounded-none lg:border-0 lg:bg-transparent lg:p-0">
              <div className="font-display text-[1.6rem] font-extrabold text-navy lg:text-3xl">{s.v}</div>
              <div className="text-[0.82rem] leading-snug text-mute lg:text-sm">{s.k}</div>
            </div>
          ))}
        </div>
      </div>

      <ul id={`${uid}-panel`} role="tabpanel" aria-labelledby={`${uid}-tab-${tab}`} className="flex flex-col gap-2 lg:block lg:border-t lg:border-navy">
        {rows.map((r, i) => {
          const isOpen = open === i;
          return (
            <li
              key={tab + r.t + r.y}
              className={`rounded-[18px] border transition-colors lg:rounded-none lg:border-0 lg:border-b lg:border-line lg:bg-transparent ${isOpen ? "border-[#cfe3f1] bg-sky-50" : "border-[#e3ecf3] bg-white"}`}
            >
              <button
                aria-expanded={isOpen}
                aria-controls={`${uid}-row-${i}`}
                onClick={() => setOpen(isOpen ? -1 : i)}
                className="grid min-h-[72px] w-full grid-cols-[minmax(0,1fr)_1.25rem] items-center gap-3 px-4 py-3.5 text-left transition-colors lg:grid-cols-[2.25rem_minmax(0,1fr)_auto_1.25rem] lg:gap-4 lg:px-3 lg:py-5 lg:hover:bg-sky-50"
              >
                <span className="hidden font-display text-xs font-bold tabular-nums text-mute lg:inline">{String(i + 1).padStart(2, "0")}</span>
                <span className="flex min-w-0 flex-col items-start gap-1 lg:block">
                  {yearTag(r, "lg:hidden")}
                  <b className="block text-base font-semibold leading-snug text-navy lg:text-[1.05rem]">{r.t}</b>
                  <span className="text-[0.85rem] text-mute lg:text-sm">{r.s}</span>
                </span>
                {yearTag(r, "hidden lg:inline")}
                <ChevronDown aria-hidden className={`h-5 w-5 text-navy transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} />
              </button>
              <div
                id={`${uid}-row-${i}`}
                className={`grid transition-[grid-template-rows] duration-300 ease-out ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
              >
                <p className="overflow-hidden px-4 text-[0.92rem] leading-relaxed text-ink/75 lg:pl-[4.25rem] lg:pr-3 lg:text-[0.95rem]">
                  <span className="block max-w-xl pb-[18px] lg:pb-6">{r.d}</span>
                </p>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
