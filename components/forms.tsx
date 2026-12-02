"use client";
import { useState, type FormEvent, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CheckCircle2, Loader2, Lock } from "lucide-react";

export function useSubmit(type: "problem" | "volunteer" | "contact" | "security") {
  const [state, setState] = useState<"idle" | "sending" | "ok" | "error">("idle");
  const [error, setError] = useState("");
  const [ref, setRef] = useState("");
  async function submit(e: FormEvent<HTMLFormElement>, extra?: (fd: FormData) => void) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) { form.reportValidity(); return false; }
    const fd = new FormData(form);
    extra?.(fd);
    setState("sending"); setError("");
    try {
      const r = await fetch(`/api/forms/${type}`, { method: "POST", body: fd });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(j.error || "Ndodhi një gabim.");
      setRef(typeof j.ref === "string" ? j.ref : "");
      setState("ok"); form.reset(); return true;
    } catch (err) {
      setState("error"); setError(err instanceof Error ? err.message : "Ndodhi një gabim."); return false;
    }
  }
  return { state, error, ref, submit, reset: () => setState("idle") };
}

export const inputCls = "w-full rounded-xl border border-line bg-white px-4 py-3.5 text-[0.97rem] text-ink outline-none transition placeholder:text-ink/35 focus:border-brand focus:ring-4 focus:ring-brand/15";

export function Field({ label, htmlFor, children, hint }: { label: string; htmlFor?: string; children: ReactNode; hint?: string }) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-2 block font-display text-[0.68rem] font-bold uppercase tracking-[0.16em] text-navy">{label}</label>
      {children}
      {hint && <p className="mt-1.5 text-xs text-mute">{hint}</p>}
    </div>
  );
}

export function Honeypot() {
  return <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px] h-0 w-0 opacity-0" />;
}

export function Privacy({ text }: { text: string }) {
  return (
    <div className="space-y-3">
      <p className="flex gap-3 rounded-xl bg-sky-50 p-4 text-[0.84rem] leading-relaxed text-navy/80"><Lock className="mt-0.5 h-4 w-4 shrink-0 text-brand-700" /><span>{text}</span></p>
      <label className="flex cursor-pointer items-start gap-3 text-sm">
        <input type="checkbox" required className="mt-0.5 h-[18px] w-[18px] shrink-0 accent-[#2e96d2]" />
        <span>Pajtohem me përdorimin e të dhënave siç përshkruhet më lart.</span>
      </label>
    </div>
  );
}

export function Status({ state, error, ok }: { state: string; error: string; ok: string }) {
  return (
    <AnimatePresence>
      {state === "ok" && <motion.p initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} role="status" className="flex items-center gap-2 rounded-xl bg-emerald-50 p-4 font-semibold text-emerald-700"><CheckCircle2 className="h-5 w-5" />{ok}</motion.p>}
      {state === "error" && <motion.p initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} role="alert" className="rounded-xl bg-red-50 p-4 font-semibold text-red-700">{error}</motion.p>}
    </AnimatePresence>
  );
}

export function SubmitButton({ sending, children, tone = "brand" }: { sending: boolean; children: ReactNode; tone?: "brand" | "sky" | "deep" }) {
  return (
    <button type="submit" disabled={sending} className={`inline-flex items-center gap-2 rounded-full px-7 py-4 font-display text-[0.76rem] font-bold uppercase tracking-[0.14em] shadow-lg transition hover:-translate-y-0.5 disabled:opacity-60 ${tone === "brand" ? "bg-brand text-white shadow-brand/30 hover:bg-brand-600" : tone === "deep" ? "bg-brand-800 text-white shadow-brand-800/30 hover:brightness-110" : "bg-sky text-navy shadow-sky/30 hover:bg-white"}`}>
      {sending && <Loader2 className="h-4 w-4 animate-spin" />}{children}
    </button>
  );
}
