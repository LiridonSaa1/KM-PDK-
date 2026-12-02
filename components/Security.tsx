"use client";
import { useState } from "react";
import { Plus } from "lucide-react";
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
          <form onSubmit={(e) => submit(e).then((ok) => ok && setService(""))} noValidate className="relative space-y-6 rounded-[1.75rem] bg-white p-6 text-ink shadow-[0_40px_80px_-40px_rgba(0,0,0,0.6)] md:p-9">
            <Honeypot />
            <fieldset>
              <legend className="mb-3 font-display text-[0.68rem] font-bold uppercase tracking-[0.16em] text-navy">Ku shërbeni?</legend>
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3">
                {data.services.map((sv) => {
                  const Icon = ICONS[sv.icon] ?? Plus;
                  const on = service === sv.v;
                  return (
                    <label key={sv.v} className={`flex min-h-[84px] cursor-pointer flex-col items-start justify-center gap-1.5 rounded-2xl border-2 px-4 py-3 transition ${on ? "border-sky bg-sky-50 text-brand-800" : "border-line hover:border-sky"}`}>
                      <input type="radio" name="sherbimi" value={sv.v} required checked={on} onChange={() => setService(sv.v)} className="sr-only" />
                      <Icon className="h-5 w-5" strokeWidth={1.8} aria-hidden />
                      <b className="font-display text-sm leading-tight">{sv.v}</b>
                      <span className="text-xs leading-snug text-mute">{sv.s}</span>
                    </label>
                  );
                })}
              </div>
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
            </div>
            <Status state={state} error={error} ok={`Kërkesa u dërgua${ref ? ` · numri #${ref}` : ""}. Do t'ju kontaktoj në telefon.`} />
          </form>
        </Reveal>
      </div>
    </section>
  );
}
