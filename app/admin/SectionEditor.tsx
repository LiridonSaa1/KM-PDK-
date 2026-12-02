"use client";
import { useEffect, useState, useTransition } from "react";
import { ArrowDown, ArrowUp, Check, ChevronDown, Loader2, Plus, RotateCcw, Trash2 } from "lucide-react";
import { ICONS } from "@/lib/icons";
import { saveSection } from "./actions";
import { SECTIONS, ICON_NAMES, type FieldDef, type SectionKey } from "./schemas";
import { btnCls, btnGhost, inputCls } from "./styles";

type Obj = Record<string, unknown>;

/* Vlera bosh për një element të ri të listës */
function blank(fields: FieldDef[]): Obj {
  const o: Obj = {};
  for (const f of fields) o[f.k] = f.type === "list" || f.type === "tags" ? [] : f.type === "icon" ? "plus" : f.type === "bool" ? false : "";
  return o;
}

const label = "mb-1.5 block text-xs font-bold uppercase tracking-wider text-mute";

function FieldInput({ f, value, onChange }: { f: FieldDef; value: unknown; onChange: (v: unknown) => void }) {
  switch (f.type) {
    case "text":
      return <input value={(value as string) ?? ""} onChange={(e) => onChange(e.target.value)} maxLength={f.max} required={f.required} className={inputCls} />;
    case "textarea":
      return <textarea value={(value as string) ?? ""} onChange={(e) => onChange(e.target.value)} maxLength={f.max} rows={f.rows ?? 3} className={`${inputCls} resize-y`} />;
    case "bool":
      return (
        <span className="flex min-h-10 items-center gap-2 text-sm">
          <input type="checkbox" checked={value === true} onChange={(e) => onChange(e.target.checked)} className="h-4 w-4 accent-[#155a84]" /> Po
        </span>
      );
    case "tags":
      return <TagsInput value={(value as string[]) ?? []} onChange={onChange} />;
    case "icon":
      return (
        <div className="flex flex-wrap gap-1.5" role="radiogroup" aria-label={f.label}>
          {ICON_NAMES.map((n) => {
            const Icon = ICONS[n];
            const on = value === n;
            return (
              <button key={n} type="button" role="radio" aria-checked={on} aria-label={n} onClick={() => onChange(n)}
                className={`grid h-10 w-10 place-items-center rounded-xl border transition ${on ? "border-brand-800 bg-sky-100 text-brand-800" : "border-line bg-white text-mute hover:text-ink"}`}>
                <Icon className="h-[18px] w-[18px]" aria-hidden />
              </button>
            );
          })}
        </div>
      );
    case "list":
      return <ListInput f={f} value={(value as Obj[]) ?? []} onChange={onChange} />;
  }
}

/* Etiketat shkruhen me presje; ruhen si listë */
const parseTags = (t: string) => t.split(",").map((x) => x.trim()).filter(Boolean);
function TagsInput({ value, onChange }: { value: string[]; onChange: (v: unknown) => void }) {
  const [text, setText] = useState(value.join(", "));
  // Rifreskohet nga jashtë (Anulo, Teksti fillestar) vetëm kur lista ndryshon vërtet
  useEffect(() => {
    setText((t) => (parseTags(t).join("|") === value.join("|") ? t : value.join(", ")));
  }, [value]);
  return <input value={text} onChange={(e) => { setText(e.target.value); onChange(parseTags(e.target.value)); }} className={inputCls} />;
}

function Fields({ fields, value, onChange }: { fields: FieldDef[]; value: Obj; onChange: (v: Obj) => void }) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {fields.map((f) => {
        const full = f.type === "textarea" || f.type === "list" || f.type === "tags" || f.type === "icon";
        // Fushat e thjeshta mbështillen me <label>, që emri të lidhet me fushën
        const Wrap = f.type === "list" || f.type === "icon" ? "div" : "label";
        return (
          <Wrap key={f.k} className={`block min-w-0 ${full ? "md:col-span-2" : ""}`}>
            {f.type !== "list" && <span className={label}>{f.label}</span>}
            <FieldInput f={f} value={value[f.k]} onChange={(v) => onChange({ ...value, [f.k]: v })} />
            {"hint" in f && f.hint && <span className="mt-1 block text-xs text-mute">{f.hint}</span>}
          </Wrap>
        );
      })}
    </div>
  );
}

function ListInput({ f, value, onChange }: { f: Extract<FieldDef, { type: "list" }>; value: Obj[]; onChange: (v: Obj[]) => void }) {
  return <List label={f.label} item={f.item} titleKey={f.titleKey} add={f.add} max={f.max} value={value} onChange={onChange} />;
}

function List({ label: title, item, titleKey, add, max = 30, value, onChange }: { label?: string; item: FieldDef[]; titleKey: string; add: string; max?: number; value: Obj[]; onChange: (v: Obj[]) => void }) {
  const [open, setOpen] = useState<number | null>(null);
  const set = (i: number, v: Obj) => onChange(value.map((x, j) => (j === i ? v : x)));
  const swap = (i: number, j: number) => {
    const c = [...value];
    [c[i], c[j]] = [c[j], c[i]];
    onChange(c);
    setOpen(open === i ? j : open === j ? i : open);
  };
  return (
    <div>
      {title && <span className={`${label} mb-2`}>{title} · {value.length}</span>}
      <ol className="space-y-2">
        {value.map((x, i) => {
          const isOpen = open === i;
          const name = String(x[titleKey] ?? "").trim() || "(pa titull)";
          return (
            <li key={i} className={`rounded-xl border bg-white ${isOpen ? "border-brand-800/40" : "border-line"}`}>
              <div className="flex items-center gap-2 p-2 pl-3">
                <span className="w-6 shrink-0 text-xs font-bold tabular-nums text-mute">{String(i + 1).padStart(2, "0")}</span>
                <button type="button" onClick={() => setOpen(isOpen ? null : i)} aria-expanded={isOpen}
                  className="flex min-h-10 min-w-0 flex-1 items-center justify-between gap-2 text-left text-sm font-semibold text-ink">
                  <span className="truncate">{name}</span>
                  <ChevronDown className={`h-4 w-4 shrink-0 text-mute transition ${isOpen ? "rotate-180" : ""}`} aria-hidden />
                </button>
                <button type="button" onClick={() => swap(i, i - 1)} disabled={i === 0} aria-label={`Lëviz lart: ${name}`} className={`${btnGhost} w-10 px-0 disabled:opacity-35`}><ArrowUp className="h-4 w-4" /></button>
                <button type="button" onClick={() => swap(i, i + 1)} disabled={i === value.length - 1} aria-label={`Lëviz poshtë: ${name}`} className={`${btnGhost} w-10 px-0 disabled:opacity-35`}><ArrowDown className="h-4 w-4" /></button>
                <button type="button" aria-label={`Fshi: ${name}`}
                  onClick={() => { if (confirm(`Ta heq “${name}”? Ndryshimi ruhet kur shtypni Ruaj.`)) { onChange(value.filter((_, j) => j !== i)); setOpen(null); } }}
                  className={`${btnGhost} w-10 px-0 text-[#9b1c1c]`}><Trash2 className="h-4 w-4" /></button>
              </div>
              {isOpen && <div className="border-t border-line p-4"><Fields fields={item} value={x} onChange={(v) => set(i, v)} /></div>}
            </li>
          );
        })}
      </ol>
      {value.length < max && (
        <button type="button" onClick={() => { onChange([...value, blank(item)]); setOpen(value.length); }} className={`${btnGhost} mt-2`}>
          <Plus className="h-4 w-4" /> {add}
        </button>
      )}
    </div>
  );
}

/** Redaktori i një seksioni: ndryshimet mbahen në shfletues dhe ruhen me një klikim, pa rifreskim faqeje. */
export default function SectionEditor({ section, initial, defaults }: { section: SectionKey; initial: unknown; defaults: unknown }) {
  const def = SECTIONS[section];
  const [value, setValue] = useState<unknown>(initial);
  const [saved, setSaved] = useState(JSON.stringify(initial));
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [pending, start] = useTransition();
  const dirty = JSON.stringify(value) !== saved;

  // Paralajmërim kur mbyllet faqja me ndryshime të paruajtura
  useEffect(() => {
    if (!dirty) return;
    const h = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", h);
    return () => window.removeEventListener("beforeunload", h);
  }, [dirty]);

  const save = () => start(async () => {
    const json = JSON.stringify(value);
    const r = await saveSection(section, json);
    setMsg({ ok: r.ok, text: r.msg });
    if (r.ok) setSaved(json);
  });

  return (
    <form onSubmit={(e) => { e.preventDefault(); save(); }} className="space-y-5">
      <section className="rounded-2xl border border-line bg-white p-5 md:p-6">
        {def.root.type === "list" ? (
          <List item={def.root.item} titleKey={def.root.titleKey} add={def.root.add} max={def.root.max} value={value as Obj[]} onChange={(v) => setValue(v)} />
        ) : (
          <div className="space-y-6"><Fields fields={def.root.fields} value={value as Obj} onChange={(v) => setValue(v)} /></div>
        )}
      </section>

      {/* Shiriti i ruajtjes qëndron poshtë ekranit */}
      <div className="sticky bottom-3 z-10 flex flex-wrap items-center gap-3 rounded-2xl border border-line bg-white/95 p-3 shadow-[0_12px_30px_-16px_rgba(10,34,56,0.35)] backdrop-blur">
        <button type="submit" disabled={pending || !dirty} className={`${btnCls} disabled:opacity-50`}>
          {pending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Check className="h-4 w-4" />} Ruaj
        </button>
        <button type="button" disabled={pending || !dirty} onClick={() => { setValue(JSON.parse(saved)); setMsg(null); }} className={`${btnGhost} disabled:opacity-50`}>Anulo</button>
        <span role="status" className={`text-sm font-semibold ${msg && !dirty ? (msg.ok ? "text-brand-800" : "text-[#9b1c1c]") : dirty ? "text-[#9a4708]" : "text-mute"}`}>
          {dirty ? (msg && !msg.ok ? msg.text : "Ka ndryshime të paruajtura") : msg ? msg.text : "Gjithçka është e ruajtur"}
        </span>
        <button type="button" onClick={() => { if (confirm("Ta rikthej tekstin fillestar? Ndryshimi ruhet vetëm kur shtypni Ruaj.")) setValue(JSON.parse(JSON.stringify(defaults))); }}
          className="ml-auto inline-flex min-h-10 items-center gap-1.5 text-sm font-semibold text-mute hover:text-ink">
          <RotateCcw className="h-4 w-4" /> Teksti fillestar
        </button>
      </div>
    </form>
  );
}
