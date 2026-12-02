import { ProfileTabs, type ProfileData } from "./ProfileTabs";
import { engagement, engagementIntro } from "@/content/site";
import { Reveal, SectionHead } from "./ui";

/* ---------------- Profili profesional ---------------- */
export function Profile({ profile }: { profile?: ProfileData }) {
  return (
    <section id="profili" className="bg-white py-24 md:py-32">
      <div className="container-x">
        <SectionHead n="02" eyebrow="Profili profesional" title="Arsim, përvojë dhe" accent="shërbim institucional." />
        <Reveal>
          <ProfileTabs profile={profile} />
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- Angazhimi: shkallët që ngjiten ---------------- */
/* Sfond #155a84; vitet dhe shkallët me #87CEEB (gjithnjë e më e fortë) */
const YEAR_TONE = ["text-sky/55", "text-sky", "text-white"];
const STEP_TONE = ["bg-sky/35", "bg-sky/65", "bg-sky"];
/* Mobile: gjerësia e shiritave (i fundit del deri në skajin e djathtë të përmbajtjes) */
const MOBILE_WIDTH = ["48%", "74%", "calc(100% + 1.25rem)"];

export function Engagement() {
  const last = engagement.length - 1;
  return (
    <section id="angazhimi" className="overflow-hidden bg-brand-800 pt-24 text-white md:pt-32">
      <div className="container-x">
        <SectionHead dark n="03" eyebrow="Angazhimi qytetar dhe politik" title="Përgjegjësi në" accent="jetën publike." lead={engagementIntro} />
        <ol className="flex flex-col gap-7 md:flex-row md:items-end md:gap-4">
          {engagement.map((e, i) => {
            const tone = i === last ? 2 : Math.min(i, 1); // i pari i zbehtë, të mesmit blu, i fundit i bardhë
            return (
              <Reveal as="li" key={e.y + e.t} delay={i * 0.12} className="flex min-w-0 flex-1 flex-col">
                {/* Mobile: shiriti që zgjatet nga e majta, me vitin brenda */}
                <div
                  className={`-ml-5 flex h-16 items-center justify-between rounded-r-2xl pl-[38px] pr-[18px] md:hidden ${STEP_TONE[tone]}`}
                  style={{ width: MOBILE_WIDTH[Math.min(i, MOBILE_WIDTH.length - 1)] }}
                >
                  <b className={`font-display text-[2rem] font-black leading-none tracking-tight ${tone === 0 ? "text-white" : "text-navy"}`}>{e.y}</b>
                  {i === last && <span className="rounded-full bg-navy px-3 py-1 text-xs font-bold text-sky">Aktualisht</span>}
                </div>
                <div className="flex flex-col gap-1.5 px-0 pt-3 md:gap-2 md:px-1 md:pb-5 md:pt-0">
                  <span className="hidden items-center gap-3 md:flex">
                    <b className={`font-display text-[clamp(2.75rem,5vw,3.5rem)] font-black leading-none tracking-tight ${YEAR_TONE[tone]}`}>{e.y}</b>
                    {i === last && <span className="rounded-full bg-sky px-3 py-1 text-xs font-bold text-navy">Aktualisht</span>}
                  </span>
                  <h3 className="font-display text-lg font-bold">{e.t}</h3>
                  <p className="leading-relaxed text-white/75">{e.s}</p>
                </div>
                <div
                  aria-hidden
                  className={`hidden rounded-t-2xl md:block ${STEP_TONE[tone]}`}
                  style={{ height: `${6 + i * 5}rem` }}
                />
              </Reveal>
            );
          })}
        </ol>
      </div>
      <div className="h-16 md:h-0" />
    </section>
  );
}
