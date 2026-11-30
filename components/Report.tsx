"use client";
import { useRef, useState } from "react";
import { motion } from "motion/react";
import { ArrowLeft, ArrowRight, Camera, ChevronsLeftRight } from "lucide-react";
import { beforeAfter, reportCategories, villages } from "@/content/site";
import { ICONS } from "@/lib/icons";
import { Reveal, Sample, SectionHead } from "./ui";
import { Field, Honeypot, Privacy, Status, SubmitButton, inputCls, useSubmit } from "./forms";

const STEPS = ["Kategoria", "Vendi", "Përshkrimi", "Kontakti"];

function Wizard() {
  const [step, setStep] = useState(0);
  const [cat, setCat] = useState("");
  const [file, setFile] = useState<string>("");
  const formRef = useRef<HTMLFormElement>(null);
  const { state, error, submit } = useSubmit("problem");

  function next() {
    const panel = formRef.current?.querySelector<HTMLElement>(`[data-step="${step}"]`);
    const inputs = panel ? Array.from(panel.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>("input,select,textarea")) : [];
    for (const el of inputs) if (!el.checkValidity()) { el.reportValidity(); return; }
    setStep((s) => Math.min(s + 1, STEPS.length - 1));
  }

  return (
    <form ref={formRef} noValidate onSubmit={async (e) => { if (await submit(e)) { setStep(0); setCat(""); setFile(""); } }} className="relative rounded-[2rem] border border-line bg-white p-6 shadow-[0_40px_80px_-50px_rgba(10,34,56,0.5)] md:p-9">
      <Honeypot />
      {/* Progresi */}
      <ol className="mb-8 grid grid-cols-4 gap-2">
        {STEPS.map((s, i) => (
          <li key={s}>
            <div className="h-1.5 overflow-hidden rounded-full bg-line"><motion.div className="h-full bg-brand" initial={false} animate={{ width: i <= step ? "100%" : "0%" }} transition={{ duration: 0.4 }} /></div>
            <span className={`mt-2 hidden font-display text-[0.62rem] font-bold uppercase tracking-[0.14em] sm:block ${i <= step ? "text-brand-700" : "text-ink/30"}`}>{i + 1}. {s}</span>
          </li>
        ))}
      </ol>

      <div className="relative min-h-[300px]">

        {/* Hapi 1 */}
        <div data-step="0" hidden={step !== 0}>
          <h3 className="mb-5 font-display text-2xl font-extrabold">Çfarë problemi ka?</h3>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {reportCategories.map((c) => {
              const Icon = ICONS[c.icon];
              const on = cat === c.v;
              return (
                <label key={c.v} className={`flex cursor-pointer flex-col items-center gap-3 rounded-2xl border-2 p-5 text-center transition ${on ? "border-brand bg-sky-50 text-brand-700" : "border-line hover:border-sky"}`}>
                  <input type="radio" name="kategoria" value={c.v} required checked={on} onChange={() => setCat(c.v)} className="sr-only" />
                  <Icon className="h-7 w-7" strokeWidth={1.7} />
                  <b className="font-display text-sm">{c.v}</b>
                </label>
              );
            })}
          </div>
        </div>

        {/* Hapi 2 */}
        <div data-step="1" hidden={step !== 1} className="space-y-5">
          <h3 className="font-display text-2xl font-extrabold">Ku ndodhet?</h3>
          <Field label="Fshati / lagjja" htmlFor="r-fshati">
            <select id="r-fshati" name="fshati" required defaultValue="" className={inputCls}>
              <option value="" disabled>Zgjidhni fshatin ose lagjen…</option>
              {villages.map((v) => <option key={v}>{v}</option>)}
            </select>
          </Field>
        </div>

        {/* Hapi 3 */}
        <div data-step="2" hidden={step !== 2} className="space-y-5">
          <h3 className="font-display text-2xl font-extrabold">Na tregoni më shumë</h3>
          <Field label="Përshkrimi" htmlFor="r-pershkrimi">
            <textarea id="r-pershkrimi" name="pershkrimi" required rows={5} placeholder="Ku saktësisht? Që sa kohë? Sa familje preken?" className={inputCls} />
          </Field>
          <label className="flex cursor-pointer items-center gap-4 rounded-2xl border-2 border-dashed border-sky p-5 transition hover:border-brand hover:bg-sky-50">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-sky-50 text-brand-700"><Camera className="h-6 w-6" /></span>
            <span className="text-sm"><b className="block font-display text-brand-700">{file || "Ngarko foto (opsionale)"}</b><span className="text-mute">ose bëni një foto me telefon · deri në 10 MB</span></span>
            <input type="file" name="foto" accept="image/*" className="sr-only" onChange={(e) => setFile(e.target.files?.[0]?.name ?? "")} />
          </label>
        </div>

        {/* Hapi 4 */}
        <div data-step="3" hidden={step !== 3} className="space-y-5">
          <h3 className="font-display text-2xl font-extrabold">Si t'ju kthejmë përgjigje?</h3>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Emri" htmlFor="r-emri"><input id="r-emri" name="emri" autoComplete="name" placeholder="Emri dhe mbiemri" className={inputCls} /></Field>
            <Field label="Telefoni" htmlFor="r-tel"><input id="r-tel" name="telefoni" type="tel" required autoComplete="tel" placeholder="+383 4X XXX XXX" className={inputCls} /></Field>
          </div>
          <Privacy text="Të dhënat përdoren vetëm për trajtimin e këtij problemi dhe për t'ju kontaktuar. Nuk u jepen palëve të treta. Fotot mund të publikohen te “Problemi → Zgjidhja” vetëm pa të dhëna personale." />
        </div>
      </div>

      <div className="mt-8 flex items-center justify-between gap-3">
        {step > 0 ? <button type="button" onClick={() => setStep(step - 1)} className="inline-flex items-center gap-2 rounded-full px-4 py-3 font-display text-[0.72rem] font-bold uppercase tracking-[0.12em] text-mute hover:text-ink"><ArrowLeft className="h-4 w-4" /> Kthehu</button> : <span />}
        {step < STEPS.length - 1
          ? <button type="button" onClick={next} className="inline-flex items-center gap-2 rounded-full bg-navy px-7 py-4 font-display text-[0.76rem] font-bold uppercase tracking-[0.14em] text-white transition hover:-translate-y-0.5 hover:bg-navy-800">Vazhdo <ArrowRight className="h-4 w-4" /></button>
          : <SubmitButton sending={state === "sending"}>Dërgo problemin <ArrowRight className="h-4 w-4" /></SubmitButton>}
      </div>
      <div className="mt-4"><Status state={state} error={error} ok="Faleminderit! Problemi u pranua. Do t'ju kontaktojmë së shpejti." /></div>
    </form>
  );
}

function BeforeAfter() {
  const [i, setI] = useState(0);
  const [pos, setPos] = useState(50);
  const b = beforeAfter[i];
  return (
    <div>
      <div className="relative aspect-[4/3] select-none overflow-hidden rounded-[2rem] bg-line shadow-[0_40px_80px_-50px_rgba(10,34,56,0.6)]">
        <Sample on={b.sample} />
        <div className="absolute inset-0 bg-cover bg-center" style={b.after ? { backgroundImage: `url('${b.after}')` } : { background: "linear-gradient(135deg,#87ceeb,#2e96d2)" }} />
        <div className="absolute inset-0 bg-cover bg-center" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)`, ...(b.before ? { backgroundImage: `url('${b.before}')` } : { background: "repeating-linear-gradient(135deg,#94a3b8 0 14px,#8693a8 14px 28px)" }) }} />
        <span className="absolute left-4 top-4 rounded-md bg-red-600 px-2.5 py-1 font-display text-[0.62rem] font-extrabold tracking-[0.16em] text-white">PARA</span>
        <span className="absolute bottom-4 right-4 rounded-md bg-emerald-600 px-2.5 py-1 font-display text-[0.62rem] font-extrabold tracking-[0.16em] text-white">PAS</span>
        <div className="pointer-events-none absolute inset-y-0 w-[3px] -translate-x-1/2 bg-white" style={{ left: `${pos}%` }}>
          <span className="absolute left-1/2 top-1/2 grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-navy shadow-xl"><ChevronsLeftRight className="h-5 w-5" /></span>
        </div>
        <input type="range" min={0} max={100} value={pos} onChange={(e) => setPos(+e.target.value)} aria-label="Krahaso foton para dhe pas" className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0" />
      </div>
      <div className="mt-5 flex items-start justify-between gap-4">
        <div><b className="font-display">{b.t}</b><p className="text-sm text-mute">{b.s}</p></div>
        <div className="flex shrink-0 gap-2">
          {beforeAfter.map((_, k) => <button key={k} onClick={() => { setI(k); setPos(50); }} aria-label={`Rasti ${k + 1}`} className={`h-2 rounded-full transition-all ${k === i ? "w-8 bg-brand" : "w-2 bg-line"}`} />)}
        </div>
      </div>
    </div>
  );
}

export default function Report() {
  return (
    <section id="raporto" className="bg-paper py-24 md:py-32">
      <div className="container-x">
        <SectionHead n="06" eyebrow="Zëri i fshatit" title="Ma trego problemin" accent="e fshatit tënd." lead="Rrugë e prishur, ujë që mungon, ndriçim që s'punon? Çdo raport e lexoj vetë dhe ju kthej përgjigje." />
        <div className="grid items-start gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          <Reveal><Wizard /></Reveal>
          <Reveal delay={0.1}>
            <div className="mb-5 flex items-center gap-3 font-display text-[0.72rem] font-bold uppercase tracking-[0.2em] text-brand-700"><span className="h-px w-8 bg-brand/60" />Problemi → Zgjidhja</div>
            <h3 className="mb-6 font-display text-2xl font-extrabold md:text-3xl">Raste që u zgjidhën pas raportimit tuaj</h3>
            <BeforeAfter />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
