"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight, Camera, CheckCircle2, ChevronLeft, ChevronRight, ChevronsLeftRight, Images, Loader2, LocateFixed, MapPin, MessageCircle, Search, Send, X } from "lucide-react";
import { beforeAfter, reportCategories, reportInfo } from "@/content/site";
import { ICONS } from "@/lib/icons";
import { Reveal, SectionHead } from "./ui";
import MunicipalitySelect from "./MunicipalitySelect";
import { Field, Honeypot, Privacy, Status, SubmitButton, inputCls, useSubmit } from "./forms";

const STEPS = ["Kategoria", "Vendi", "Përshkrimi", "Kontakti"];

/* ---------------- Si funksionon ---------------- */
function HowItWorks() {
  const items = [
    { Icon: Send, t: "Raportoni", s: "Kategoria, vendi dhe një foto. Dy minuta." },
    { Icon: Search, t: "E shqyrtoj vetë", s: "Çdo raport e lexoj dhe e çoj te institucioni përgjegjës." },
    { Icon: MessageCircle, t: "Ju kthej përgjigje", s: reportInfo.replyTime ? `Brenda ${reportInfo.replyTime}, në telefonin që lini.` : "Në telefonin që lini, sapo të kem informacion." },
  ];
  return (
    /* Në telefon: një kartë me tre rreshta; nga md: tri karta krah për krah */
    <ol className="mb-8 rounded-[1.25rem] border border-line bg-white px-4 py-1 md:mb-12 md:grid md:grid-cols-3 md:gap-3 md:rounded-none md:border-0 md:bg-transparent md:p-0">
      {items.map(({ Icon, t, s }, i) => (
        <li key={t} className="flex items-start gap-3 border-b border-[#e8eff5] py-3.5 last:border-b-0 md:gap-4 md:rounded-2xl md:border md:border-line md:bg-white md:p-5 md:last:border-b">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-[11px] bg-sky text-brand-800 md:h-11 md:w-11 md:rounded-xl"><Icon className="h-[18px] w-[18px] md:h-5 md:w-5" /></span>
          <span>
            <b className="block font-display text-[0.95rem] text-brand-800"><span className="mr-1.5 opacity-60">{i + 1}</span>{t}</b>
            <span className="text-sm leading-relaxed text-mute">{s}</span>
          </span>
        </li>
      ))}
    </ol>
  );
}

/* ---------------- Formulari në 4 hapa ---------------- */
function Wizard() {
  const [step, setStep] = useState(0);
  const [cat, setCat] = useState("");
  const [komuna, setKomuna] = useState("");
  const [fshati, setFshati] = useState("");
  const [desc, setDesc] = useState("");
  const [photo, setPhoto] = useState<{ name: string; url: string } | null>(null);
  const [geo, setGeo] = useState<{ state: "idle" | "busy" | "ok" | "error"; link?: string; msg?: string }>({ state: "idle" });
  const formRef = useRef<HTMLFormElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const { state, error, ref, submit, reset } = useSubmit("problem");

  useEffect(() => () => { if (photo) URL.revokeObjectURL(photo.url); }, [photo]);

  // Pas dërgimit kartela e konfirmimit është më e shkurtër: e sjellim në pamje
  const doneRef = useRef<HTMLDivElement>(null);
  useEffect(() => { if (state === "ok") doneRef.current?.scrollIntoView({ behavior: "smooth", block: "center" }); }, [state]);

  function next() {
    const panel = formRef.current?.querySelector<HTMLElement>(`[data-step="${step}"]`);
    const inputs = panel ? Array.from(panel.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>("input,select,textarea")) : [];
    for (const el of inputs) if (!el.checkValidity()) { el.reportValidity(); return; }
    setStep((s) => Math.min(s + 1, STEPS.length - 1));
  }

  function pickCategory(v: string) {
    setCat(v);
    setTimeout(() => setStep((s) => (s === 0 ? 1 : s)), 280); // kalon vetë te hapi tjetër
  }

  function locate() {
    if (!("geolocation" in navigator)) { setGeo({ state: "error", msg: "Shfletuesi nuk e lejon vendndodhjen." }); return; }
    setGeo({ state: "busy" });
    navigator.geolocation.getCurrentPosition(
      (p) => {
        const lat = p.coords.latitude.toFixed(5), lng = p.coords.longitude.toFixed(5);
        setGeo({ state: "ok", link: `https://www.google.com/maps?q=${lat},${lng}`, msg: `Saktësia rreth ${Math.round(p.coords.accuracy)} m` });
      },
      () => setGeo({ state: "error", msg: "Vendndodhja nuk u mor. Shkruani fshatin ose rrugën më poshtë." }),
      { enableHighAccuracy: true, timeout: 10000 },
    );
  }

  function pickPhoto(f?: File) {
    if (photo) URL.revokeObjectURL(photo.url);
    setPhoto(f ? { name: f.name, url: URL.createObjectURL(f) } : null);
  }
  function clearPhoto() {
    pickPhoto(undefined);
    if (fileRef.current) fileRef.current.value = "";
  }

  function startOver() {
    reset(); setStep(0); setCat(""); setKomuna(""); setFshati(""); setDesc(""); setGeo({ state: "idle" }); clearPhoto();
  }

  const CatIcon = cat ? ICONS[reportCategories.find((c) => c.v === cat)?.icon ?? "plus"] : null;
  const place = [fshati, komuna].filter(Boolean).join(", ");

  /* Pas dërgimit: ekrani i konfirmimit */
  if (state === "ok") {
    return (
      <motion.div ref={doneRef} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="scroll-mt-28 rounded-[2rem] border border-line bg-white p-7 shadow-[0_40px_80px_-50px_rgba(10,34,56,0.5)] md:p-10" role="status">
        <span className="grid h-14 w-14 place-items-center rounded-2xl bg-sky text-brand-800"><CheckCircle2 className="h-7 w-7" /></span>
        <h3 className="mt-6 font-display text-2xl font-extrabold text-brand-800 md:text-3xl">Faleminderit! Raporti u pranua.</h3>
        {ref && <p className="mt-2 text-mute">Numri i raportit: <b className="font-display text-ink">#{ref}</b>. Ruajeni nëse doni të pyesni për të.</p>}
        <ol className="mt-7 space-y-3">
          {["E lexoj vetë raportin tuaj.", "Ju kontaktoj në telefonin që keni lënë.", "Kur zgjidhet, rasti mund të shfaqet te “Problemi → Zgjidhja”, pa të dhëna personale."].map((t, i) => (
            <li key={t} className="flex items-start gap-3">
              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-sky font-display text-xs font-extrabold text-brand-800">{i + 1}</span>
              <span className="pt-0.5">{t}</span>
            </li>
          ))}
        </ol>
        <button type="button" onClick={startOver} className="mt-8 inline-flex items-center gap-2 rounded-full border-2 border-brand-800 px-6 py-3 font-display text-[0.74rem] font-bold uppercase tracking-[0.12em] text-brand-800 transition hover:bg-brand-800 hover:text-white">
          Raporto një problem tjetër <ArrowRight className="h-4 w-4" />
        </button>
      </motion.div>
    );
  }

  return (
    <form ref={formRef} noValidate onSubmit={(e) => submit(e)} className="relative rounded-[1.5rem] border border-line bg-white p-5 shadow-[0_40px_80px_-50px_rgba(10,34,56,0.5)] sm:rounded-[2rem] sm:p-6 md:p-9">
      <Honeypot />
      <input type="hidden" name="vendndodhja" value={geo.link ?? ""} />

      {/* Progresi */}
      <ol className="grid grid-cols-4 gap-2 sm:mb-8" aria-label={`Hapi ${step + 1} nga ${STEPS.length}`}>
        {STEPS.map((s, i) => (
          <li key={s}>
            <div className="h-1.5 overflow-hidden rounded-full bg-line"><motion.div className="h-full bg-sky" initial={false} animate={{ width: i <= step ? "100%" : "0%" }} transition={{ duration: 0.4 }} /></div>
            <span className={`mt-2 hidden font-display text-[0.62rem] font-bold uppercase tracking-[0.14em] sm:block ${i <= step ? "text-brand-800" : "text-ink/30"}`}>{i + 1}. {s}</span>
          </li>
        ))}
      </ol>
      {/* Në telefon emrat e hapave nuk nxënë: tregohet vetëm hapi aktual */}
      <p aria-hidden className="mb-6 mt-2.5 font-display text-[0.68rem] font-bold uppercase tracking-[0.14em] text-brand-800 sm:hidden">
        Hapi {step + 1} nga {STEPS.length} · <span className="text-mute">{STEPS[step]}</span>
      </p>

      <div className="relative min-h-[300px]">
        {/* Hapi 1 */}
        <div data-step="0" hidden={step !== 0}>
          <h3 className="mb-5 font-display text-2xl font-extrabold">Çfarë problemi ka?</h3>
          <div className="grid grid-cols-2 gap-3">
            {reportCategories.map((c) => {
              const Icon = ICONS[c.icon];
              const on = cat === c.v;
              return (
                <label key={c.v} className={`flex min-h-[88px] cursor-pointer flex-col items-center justify-center gap-2.5 rounded-2xl border-2 p-4 text-center transition sm:gap-3 sm:p-5 ${on ? "border-sky bg-sky-50 text-brand-800" : "border-line hover:border-sky"}`}>
                  <input type="radio" name="kategoria" value={c.v} required checked={on} onChange={() => pickCategory(c.v)} className="sr-only" />
                  <Icon className="h-7 w-7" strokeWidth={1.7} />
                  <b className="font-display text-sm">{c.v}</b>
                  {c.s && <span className="-mt-1.5 text-xs text-mute">{c.s}</span>}
                </label>
              );
            })}
          </div>
        </div>

        {/* Hapi 2 */}
        <div data-step="1" hidden={step !== 1} className="space-y-5">
          <h3 className="font-display text-2xl font-extrabold">Ku ndodhet?</h3>
          <div className="flex flex-wrap items-center gap-3">
            <button type="button" onClick={locate} disabled={geo.state === "busy"} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-sky px-5 font-display text-[0.74rem] font-bold uppercase tracking-[0.1em] text-brand-800 transition hover:brightness-105 disabled:opacity-70">
              {geo.state === "busy" ? <Loader2 className="h-4 w-4 animate-spin" /> : <LocateFixed className="h-4 w-4" />}
              Përdor vendndodhjen time
            </button>
            {geo.state === "ok" && <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-800"><CheckCircle2 className="h-4 w-4" /> Vendndodhja u shtua · <a href={geo.link} target="_blank" rel="noopener" className="underline">shiko në hartë</a> <span className="font-normal text-mute">({geo.msg})</span></span>}
            {geo.state === "error" && <span className="text-sm text-mute">{geo.msg}</span>}
          </div>
          <Field label="Komuna" htmlFor="r-komuna">
            <MunicipalitySelect id="r-komuna" name="komuna" required value={komuna} onChange={setKomuna} />
          </Field>
          <Field label="Fshati / lagjja / rruga" htmlFor="r-fshati">
            <input id="r-fshati" name="fshati" value={fshati} onChange={(e) => setFshati(e.target.value)} className={inputCls} />
          </Field>
        </div>

        {/* Hapi 3 */}
        <div data-step="2" hidden={step !== 2} className="space-y-5">
          <h3 className="font-display text-2xl font-extrabold">Na tregoni më shumë</h3>
          <Field label="Përshkrimi" htmlFor="r-pershkrimi">
            <textarea id="r-pershkrimi" name="pershkrimi" required rows={5} value={desc} onChange={(e) => setDesc(e.target.value)} placeholder="Ku saktësisht? Që sa kohë? Sa familje preken?" className={inputCls} />
          </Field>
          <input ref={fileRef} id="r-foto" type="file" name="foto" accept="image/*" className="sr-only" onChange={(e) => pickPhoto(e.target.files?.[0])} />
          {photo ? (
            <div className="flex items-center gap-4 rounded-2xl border-2 border-sky bg-sky-50 p-3">
              <img src={photo.url} alt="Parapamja e fotos" className="h-20 w-20 shrink-0 rounded-xl object-cover" />
              <span className="min-w-0 flex-1 text-sm"><b className="block truncate font-display text-brand-800">{photo.name}</b><label htmlFor="r-foto" className="cursor-pointer text-mute underline">Ndrysho foton</label></span>
              <button type="button" onClick={clearPhoto} aria-label="Hiq foton" className="grid h-11 w-11 shrink-0 place-items-center rounded-full text-brand-800 transition hover:bg-white"><X className="h-5 w-5" /></button>
            </div>
          ) : (
            <label htmlFor="r-foto" className="flex cursor-pointer items-center gap-4 rounded-2xl border-2 border-dashed border-sky p-5 transition hover:bg-sky-50">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-sky text-brand-800"><Camera className="h-6 w-6" /></span>
              <span className="text-sm"><b className="block font-display text-brand-800">Ngarko foto (opsionale)</b><span className="text-mute">ose bëni një foto me telefon · deri në 10 MB</span></span>
            </label>
          )}
        </div>

        {/* Hapi 4 */}
        <div data-step="3" hidden={step !== 3} className="space-y-5">
          <h3 className="font-display text-2xl font-extrabold">Si t&apos;ju kthejmë përgjigje?</h3>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Emri" htmlFor="r-emri"><input id="r-emri" name="emri" autoComplete="name" placeholder="Emri dhe mbiemri" className={inputCls} /></Field>
            <Field label="Telefoni" htmlFor="r-tel"><input id="r-tel" name="telefoni" type="tel" required autoComplete="tel" placeholder="+383 4X XXX XXX" className={inputCls} /></Field>
          </div>
          <Privacy text="Të dhënat përdoren vetëm për trajtimin e këtij problemi dhe për t'ju kontaktuar. Nuk u jepen palëve të treta. Fotot mund të publikohen te “Problemi → Zgjidhja” vetëm pa të dhëna personale." />
        </div>
      </div>

      {/* Raporti juaj: përmbledhja që mbushet gjatë hapave */}
      {cat && (
        <div className="mt-6 rounded-2xl bg-paper p-4" aria-live="polite">
          <span className="font-display text-[0.62rem] font-bold uppercase tracking-[0.16em] text-mute">Raporti juaj</span>
          <div className="mt-2 flex flex-wrap gap-2 text-sm">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 font-semibold text-brand-800 ring-1 ring-line">{CatIcon && <CatIcon className="h-4 w-4" />}{cat}</span>
            {(place || geo.state === "ok") && <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 ring-1 ring-line"><MapPin className="h-4 w-4 text-brand-800" />{place || "Vendndodhja nga telefoni"}</span>}
            {desc && <span className="max-w-full truncate rounded-full bg-white px-3 py-1.5 ring-1 ring-line">“{desc.length > 48 ? desc.slice(0, 48) + "…" : desc}”</span>}
            {photo && <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 ring-1 ring-line"><Camera className="h-4 w-4 text-brand-800" />1 foto</span>}
          </div>
        </div>
      )}

      <div className="mt-8 flex items-center justify-between gap-3">
        {step > 0 ? <button type="button" onClick={() => setStep(step - 1)} className="inline-flex items-center gap-2 rounded-full px-4 py-3 font-display text-[0.72rem] font-bold uppercase tracking-[0.12em] text-mute hover:text-ink"><ArrowLeft className="h-4 w-4" /> Kthehu</button> : <span className="hidden sm:block" />}
        {step < STEPS.length - 1
          ? <button type="button" onClick={next} className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-brand-800 px-7 py-4 font-display text-[0.76rem] font-bold uppercase tracking-[0.14em] text-white transition hover:-translate-y-0.5 hover:brightness-110 sm:flex-none">Vazhdo <ArrowRight className="h-4 w-4" /></button>
          : <SubmitButton tone="deep" sending={state === "sending"}>Dërgo problemin <ArrowRight className="h-4 w-4" /></SubmitButton>}
      </div>
      <div className="mt-4"><Status state={state} error={error} ok="" /></div>
    </form>
  );
}

/* ---------------- Problemi → Zgjidhja ---------------- */
const fmt = (d: string) => d.split("-").reverse().join(".");
const days = (a: string, b: string) => Math.max(0, Math.round((Date.parse(b) - Date.parse(a)) / 864e5));

type Case = { t: string; s?: string; reported?: string; solved?: string; before: string; after: string };
function BeforeAfter({ all }: { all: Case[] }) {
  const cases = all.filter((b) => b.before && b.after); // vetëm raste me foto reale
  const [i, setI] = useState(0);
  const [pos, setPos] = useState(50);
  const [hold, setHold] = useState(false);
  const reduce = useReducedMotion();
  const n = cases.length;

  useEffect(() => {
    if (n < 2 || hold || reduce) return;
    const t = setTimeout(() => { setI((k) => (k + 1) % n); setPos(50); }, 7000);
    return () => clearTimeout(t);
  }, [i, n, hold, reduce]);

  if (n === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-3 rounded-[1.5rem] border-2 border-dashed border-sky bg-white px-6 py-9 text-center sm:aspect-[4/3] sm:gap-4 sm:rounded-[2rem] sm:p-8">
        <span className="grid h-14 w-14 place-items-center rounded-2xl bg-sky text-brand-800"><Images className="h-7 w-7" /></span>
        <b className="font-display text-xl text-brand-800">Rastet e para do të shfaqen këtu</b>
        <p className="max-w-sm text-sm leading-relaxed text-mute">Kur një problem i raportuar zgjidhet, këtu publikohen fotot para dhe pas, pa të dhëna personale.</p>
      </div>
    );
  }

  const b = cases[i % n];
  const go = (d: number) => { setI((k) => (k + d + n) % n); setPos(50); };
  const status = b.reported && b.solved ? `Raportuar ${fmt(b.reported)} → Zgjidhur ${fmt(b.solved)} · ${days(b.reported, b.solved)} ditë` : b.s;

  return (
    <div onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)} onFocusCapture={() => setHold(true)} onBlurCapture={() => setHold(false)}>
      <div className="relative aspect-[4/3] select-none overflow-hidden rounded-[2rem] bg-line shadow-[0_40px_80px_-50px_rgba(10,34,56,0.6)]">
        <AnimatePresence initial={false}>
          <motion.div key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }} className="absolute inset-0">
            <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url('${b.after}')` }} />
            <div className="absolute inset-0 bg-cover bg-center" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)`, backgroundImage: `url('${b.before}')` }} />
          </motion.div>
        </AnimatePresence>
        <span className="absolute left-4 top-4 rounded-md bg-brand-800 px-2.5 py-1 font-display text-[0.62rem] font-extrabold tracking-[0.16em] text-white">PARA</span>
        <span className="absolute bottom-4 right-4 rounded-md bg-sky px-2.5 py-1 font-display text-[0.62rem] font-extrabold tracking-[0.16em] text-brand-800">PAS</span>
        <div className="pointer-events-none absolute inset-y-0 w-[3px] -translate-x-1/2 bg-white" style={{ left: `${pos}%` }}>
          <span className="absolute left-1/2 top-1/2 grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-brand-800 shadow-xl"><ChevronsLeftRight className="h-5 w-5" /></span>
        </div>
        <input type="range" min={0} max={100} value={pos} onChange={(e) => setPos(+e.target.value)} aria-label="Krahaso foton para dhe pas" className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0" />
      </div>
      <div className="mt-5 flex items-start justify-between gap-4">
        <div className="min-w-0"><b className="font-display">{b.t}</b>{status && <p className="text-sm text-mute">{status}</p>}</div>
        {n > 1 && (
          <div className="flex shrink-0 items-center gap-2">
            <button type="button" onClick={() => go(-1)} aria-label="Rasti i mëparshëm" className="grid h-11 w-11 place-items-center rounded-full border border-line text-brand-800 transition hover:bg-sky-50"><ChevronLeft className="h-5 w-5" /></button>
            <span className="font-display text-sm font-bold text-brand-800">{i + 1}<span className="text-mute"> / {n}</span></span>
            <button type="button" onClick={() => go(1)} aria-label="Rasti tjetër" className="grid h-11 w-11 place-items-center rounded-full bg-brand-800 text-white transition hover:brightness-110"><ChevronRight className="h-5 w-5" /></button>
          </div>
        )}
      </div>
    </div>
  );
}

export default function Report({ cases = beforeAfter }: { cases?: Case[] }) {
  return (
    <section id="raporto" className="bg-paper py-24 md:py-32">
      <div className="container-x">
        <SectionHead skyAccent n="05" eyebrow="Zëri i qytetarëve" title="Ma trego problemin" accent="e vendit tënd." lead="Rrugë e prishur, ujë që mungon, ndriçim që s'punon? Çdo raport e lexoj vetë dhe ju kthej përgjigje." />
        <Reveal><HowItWorks /></Reveal>
        <div className="grid items-start gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          <Reveal><Wizard /></Reveal>
          <Reveal delay={0.1}>
            <div className="mb-5 flex items-center gap-3 font-display text-[0.72rem] font-bold uppercase tracking-[0.2em] text-brand-800"><span className="h-px w-8 bg-sky" />Problemi → Zgjidhja</div>
            <h3 className="mb-6 font-display text-2xl font-extrabold md:text-3xl">Raste që u zgjidhën pas raportimit tuaj</h3>
            <BeforeAfter all={cases} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
