"use client";
import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Plus } from "lucide-react";
import { ICONS } from "@/lib/icons";
import { security } from "@/content/site";
import { Reveal, SectionHead } from "./ui";
import MunicipalitySelect from "./MunicipalitySelect";
import { Field, Honeypot, Privacy, Status, SubmitButton, inputCls, useSubmit } from "./forms";

type SecurityData = { title: string; accent: string; lead: string; promises: { icon: string; t: string; s: string }[]; services: { icon: string; v: string; s: string }[]; types: readonly string[] };

/* ---------------- Siguria publike: kërkesat e FSK-së, Policisë, zjarrfikësve ---------------- */
export default function Security({ data = security }: { data?: SecurityData }) {
  const { state, error, ref, submit } = useSubmit("security");
  const [service, setService] = useState("");
  const [step, setStep] = useState<1 | 2>(1);
  const [needService, setNeedService] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const step1 = useRef<HTMLDivElement>(null);

  /* Kalon në hapin tjetër vetëm kur hapi i parë është plotësuar */
  const go = (to: 1 | 2) => {
    if (to === 2) {
      if (!service) { setNeedService(true); return; }
      const bad = [...step1.current!.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>("select, textarea")].find((el) => !el.checkValidity());
      if (bad) { bad.reportValidity(); return; }
    }
    setStep(to);
    const top = formRef.current!.getBoundingClientRect().top;
    if (top < 0) formRef.current!.scrollIntoView({ behavior: "smooth", block: "start" });
    requestAnimationFrame(() => formRef.current!.querySelector<HTMLElement>(to === 2 ? "#s-tel" : "#s-kerkesa")?.focus({ preventScroll: true }));
  };

  return (
    <section id="siguria" className="relative overflow-hidden bg-brand-800 py-24 text-white md:py-32">
      <div className="container-x grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-16">
        <div>
          <SectionHead dark n="06" eyebrow="Siguria publike" title={data.title} accent={data.accent} lead={data.lead} />
          <Reveal>
            <ul className="-mt-4 flex flex-col gap-3 md:-mt-8">
              {data.promises.map(({ icon, t, s }) => {
                const Icon = ICONS[icon] ?? Plus;
                return (
                <li key={t} className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.06] p-4 md:p-5">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-sky text-navy"><Icon className="h-5 w-5" aria-hidden /></span>
                  <span>
                    <b className="block font-display text-[0.98rem]">{t}</b>
                    <span className="text-sm leading-relaxed text-white/70">{s}</span>
                  </span>
                </li>
              );
              })}
            </ul>
          </Reveal>
        </div>

        <Reveal>
          <form ref={formRef} onSubmit={(e) => submit(e).then((ok) => { if (ok) { setService(""); setStep(1); } })} noValidate className="relative scroll-mt-24 space-y-6 rounded-[1.75rem] bg-white p-6 text-ink shadow-[0_40px_80px_-40px_rgba(0,0,0,0.6)] md:p-9">
            <Honeypot />
            {/* Hapat */}
            <div>
              <div className="flex items-center justify-between text-xs font-bold uppercase tracking-[0.14em]">
                <span className="text-brand-800">Hapi {step} nga 2</span>
                <span className="text-mute">{step === 1 ? "Kërkesa" : "Kontakti"}</span>
              </div>
              <div className="mt-2 grid grid-cols-2 gap-1.5" aria-hidden>
                <span className="h-1.5 rounded-full bg-brand-800" />
                <span className={`h-1.5 rounded-full transition-colors ${step === 2 ? "bg-brand-800" : "bg-line"}`} />
              </div>
            </div>

            <div ref={step1} className={step === 1 ? "space-y-6" : "hidden"}>
            <fieldset>
              <legend className="mb-3 font-display text-[0.68rem] font-bold uppercase tracking-[0.16em] text-navy">Ku shërbeni?</legend>
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3">
                {data.services.map((sv) => {
                  const Icon = ICONS[sv.icon] ?? Plus;
                  const on = service === sv.v;
                  return (
                    <label key={sv.v} className={`flex min-h-[84px] cursor-pointer flex-col items-start justify-center gap-1.5 rounded-2xl border-2 px-4 py-3 transition ${on ? "border-sky bg-sky-50 text-brand-800" : "border-line hover:border-sky"}`}>
                      <input type="radio" name="sherbimi" value={sv.v} required checked={on} onChange={() => { setService(sv.v); setNeedService(false); }} className="sr-only" />
                      <Icon className="h-5 w-5" strokeWidth={1.8} aria-hidden />
                      <b className="font-display text-sm leading-tight">{sv.v}</b>
                      <span className="text-xs leading-snug text-mute">{sv.s}</span>
                    </label>
                  );
                })}
              </div>
              {needService && <p role="alert" className="mt-2 text-sm font-semibold text-[#9b1c1c]">Zgjidhni ku shërbeni.</p>}
            </fieldset>

            <Field label="Për çka është kërkesa?" htmlFor="s-lloji">
              <select id="s-lloji" name="lloji" required defaultValue="" className={inputCls}>
                <option value="" disabled>Zgjidhni llojin…</option>
                {data.types.map((t) => <option key={t}>{t}</option>)}
              </select>
            </Field>

            <Field label="Kërkesa juaj" htmlFor="s-kerkesa">
              <textarea id="s-kerkesa" name="kerkesa" required rows={5} maxLength={4000} placeholder="Përshkruani shkurt situatën dhe çka kërkoni…" className={`${inputCls} resize-y`} />
            </Field>

            <button type="button" onClick={() => go(2)} className="inline-flex items-center gap-2 rounded-full bg-brand-800 px-7 py-4 font-display text-[0.76rem] font-bold uppercase tracking-[0.14em] text-white shadow-lg shadow-brand-800/30 transition hover:-translate-y-0.5 hover:brightness-110">
              Vazhdo <ArrowRight className="h-4 w-4" aria-hidden />
            </button>
            </div>

            <div className={step === 2 ? "space-y-6" : "hidden"}>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              <Field label="Emri (opsional)" htmlFor="s-emri">
                <input id="s-emri" name="emri" autoComplete="name" className={inputCls} />
              </Field>
              <Field label="Telefoni" htmlFor="s-tel">
                <input id="s-tel" name="telefoni" type="tel" required autoComplete="tel" inputMode="tel" placeholder="044 123 456" className={inputCls} />
              </Field>
              <Field label="Komuna (opsional)" htmlFor="s-komuna">
                <MunicipalitySelect id="s-komuna" name="komuna" />
              </Field>
              <Field label="Njësia / stacioni (opsional)" htmlFor="s-njesia">
                <input id="s-njesia" name="njesia" placeholder="p.sh. Stacioni Ferizaj" className={inputCls} />
              </Field>
            </div>

            <Privacy text="Të dhënat përdoren vetëm për trajtimin e kësaj kërkese dhe për t'ju kontaktuar. Nuk u jepen eprorëve, institucioneve apo palëve të treta pa pëlqimin tuaj." />

            <div className="flex flex-wrap items-center gap-4">
              <SubmitButton sending={state === "sending"} tone="deep">Dërgo kërkesën</SubmitButton>
              <button type="button" onClick={() => go(1)} className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-mute hover:text-ink">
                <ArrowLeft className="h-4 w-4" aria-hidden /> Kthehu
              </button>
            </div>
            </div>
            <Status state={state} error={error} ok={`Kërkesa u dërgua${ref ? ` · numri #${ref}` : ""}. Do t'ju kontaktoj në telefon.`} />
          </form>
        </Reveal>
      </div>
    </section>
  );
}
