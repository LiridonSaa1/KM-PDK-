import Image from "next/image";
import { GraduationCap, MapPin, Briefcase } from "lucide-react";
import { about, career, education, engagement, extras, media, person, values } from "@/content/site";
import { ICONS } from "@/lib/icons";
import { PhotoSlot, Reveal, SectionHead } from "./ui";

/* ---------------- Vlerat ---------------- */
export function Values() {
  return (
    <section id="vlerat" className="relative bg-paper py-20 md:py-28">
      <div className="container-x grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {values.map((v, i) => {
          const Icon = ICONS[v.icon];
          return (
            <Reveal key={v.title} delay={i * 0.08} className="group relative overflow-hidden rounded-3xl border border-line bg-white p-7 transition duration-500 hover:-translate-y-1.5 hover:border-transparent hover:shadow-[0_30px_60px_-30px_rgba(10,34,56,0.35)]">
              <div aria-hidden className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-sky/0 blur-2xl transition duration-700 group-hover:bg-sky/40" />
              <span className="absolute right-6 top-6 font-display text-xs font-bold text-ink/20">0{i + 1}</span>
              <span className="relative mb-6 grid h-14 w-14 place-items-center rounded-2xl bg-sky-50 text-brand-700 ring-1 ring-sky/40 transition duration-500 group-hover:bg-brand group-hover:text-white">
                <Icon className="h-6 w-6" strokeWidth={1.8} />
              </span>
              <h3 className="relative font-display text-sm font-extrabold uppercase tracking-[0.18em]">{v.title}</h3>
              <p className="relative mt-3 leading-relaxed text-mute">{v.text}</p>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

/* ---------------- Për mua ---------------- */
export function About() {
  return (
    <section id="per-mua" className="bg-white py-24 md:py-32">
      <div className="container-x grid items-center gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <Reveal className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div aria-hidden className="absolute inset-0 translate-x-3 translate-y-3 rounded-[2rem] md:-inset-4 md:translate-x-6 md:translate-y-6 border-2 border-brand/30" />
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-[0_40px_80px_-40px_rgba(10,34,56,0.5)]">
            {media.assembly ? (
              <Image src={media.assembly} alt={`${person.firstName} ${person.lastName} në Kuvendin e Republikës së Kosovës`} fill sizes="(max-width:1024px) 90vw, 520px" className="object-cover" />
            ) : <PhotoSlot label="Foto në Kuvendin e Kosovës" />}
          </div>
          <div className="absolute right-3 top-6 rounded-2xl bg-navy sm:-right-8 sm:top-10 p-5 text-center text-white shadow-2xl">
            <b className="block font-display text-4xl font-black leading-none text-sky">IX</b>
            <span className="mt-1 block text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-white/70">Legjislatura</span>
          </div>
          <div className="absolute -bottom-6 left-6 flex items-center gap-3 rounded-2xl bg-white p-3 pr-5 shadow-xl ring-1 ring-line">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-sky-50 text-brand-700"><MapPin className="h-5 w-5" /></span>
            <span className="text-sm"><b className="block font-display">Doganaj, Kaçanik</b><span className="text-mute">15 gusht 1990</span></span>
          </div>
        </Reveal>

        <div>
          <SectionHead n="01" eyebrow="Për mua" title="Përvojë, arsim dhe përkushtim" accent="në shërbim të qytetarëve." />
          <Reveal className="-mt-6 space-y-4 text-lg leading-relaxed text-mute">
            {about.text.map((t) => <p key={t}>{t}</p>)}
          </Reveal>
          <div className="mt-10 grid gap-3 sm:grid-cols-2">
            {about.facts.map((f, i) => (
              <Reveal key={f.k} delay={i * 0.06} className="rounded-2xl border border-line bg-paper p-5 transition hover:border-brand/40 hover:bg-sky-50">
                <small className="block font-display text-[0.66rem] font-bold uppercase tracking-[0.18em] text-brand-700">{f.k}</small>
                <b className="mt-1 block font-semibold">{f.v}</b>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Profili profesional ---------------- */
export function Profile() {
  return (
    <section id="profili" className="bg-paper py-24 md:py-32">
      <div className="container-x">
        <SectionHead n="02" eyebrow="Profili profesional" title="Arsim, përvojë dhe" accent="shërbim institucional." />
        <div className="grid gap-5 lg:grid-cols-[1fr_1.35fr]">
          <Reveal className="rounded-[2rem] border border-line bg-white p-8 md:p-10">
            <div className="mb-8 flex items-center gap-3">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand text-white"><GraduationCap className="h-6 w-6" /></span>
              <h3 className="font-display text-lg font-extrabold uppercase tracking-[0.12em]">Arsimi</h3>
            </div>
            <ul className="space-y-1">
              {education.map((e) => (
                <li key={e.t} className="group grid grid-cols-[64px_1fr] gap-4 rounded-xl p-3 transition hover:bg-sky-50">
                  <b className="font-display text-sm font-black text-brand">{e.y}</b>
                  <span><b className="block font-semibold">{e.t}</b><span className="text-sm text-mute">{e.s}</span></span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.1} className="rounded-[2rem] bg-navy p-8 text-white md:p-10">
            <div className="mb-8 flex items-center gap-3">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-sky text-navy"><Briefcase className="h-6 w-6" /></span>
              <h3 className="font-display text-lg font-extrabold uppercase tracking-[0.12em]">Përvoja profesionale</h3>
            </div>
            <ol className="relative ml-2 border-l border-white/15">
              {career.map((c) => (
                <li key={c.t + c.y} className="relative pb-7 pl-8 last:pb-0">
                  <span className={`absolute -left-[7px] top-1.5 h-3.5 w-3.5 rounded-full border-2 ${c.now ? "border-sky bg-sky shadow-[0_0_0_6px_rgba(135,206,235,0.2)]" : "border-brand bg-navy"}`} />
                  <small className={`font-display text-[0.72rem] font-bold uppercase tracking-[0.16em] ${c.now ? "text-sky" : "text-brand"}`}>{c.y}</small>
                  <b className="mt-0.5 block font-semibold">{c.t}</b>
                  <span className="text-sm text-white/60">{c.s}</span>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
        <div className="mt-5 grid gap-5 md:grid-cols-2">
          {extras.map((x, i) => {
            const Icon = ICONS[x.icon];
            return (
              <Reveal key={x.t} delay={i * 0.08} className="flex gap-5 rounded-[2rem] border border-line bg-white p-8">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-sky-50 text-brand-700"><Icon className="h-6 w-6" /></span>
                <div><h4 className="font-display font-extrabold">{x.t}</h4><p className="mt-2 leading-relaxed text-mute">{x.s}</p></div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Angazhimi ---------------- */
export function Engagement() {
  return (
    <section id="angazhimi" className="grain relative overflow-hidden bg-navy py-24 text-white md:py-32">
      <div aria-hidden className="grid-lines absolute inset-0 opacity-60" />
      <div className="container-x relative">
        <SectionHead dark n="03" eyebrow="Angazhimi qytetar dhe politik" title="Përgjegjësi në" accent="jetën publike." />
        <div className="relative grid gap-10 md:grid-cols-3 md:gap-6">
          <div aria-hidden className="absolute left-0 right-0 top-[3.1rem] hidden h-px bg-gradient-to-r from-brand via-sky to-transparent md:block" />
          {engagement.map((e, i) => (
            <Reveal key={e.y} delay={i * 0.12} className="relative">
              <b className={`relative inline-block bg-navy pr-5 font-display text-[clamp(3rem,6vw,4.5rem)] font-black leading-none tracking-tight ${i === engagement.length - 1 ? "text-sky" : "text-white"}`}>{e.y}</b>
              <div className="mt-8 rounded-3xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur transition hover:bg-white/[0.08]">
                <h3 className="font-display text-lg font-bold">{e.t}</h3>
                <p className="mt-2 text-white/60">{e.s}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
