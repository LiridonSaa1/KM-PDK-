"use client";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { Check, ChevronDown, MapPin, Search, X } from "lucide-react";
import { municipalities } from "@/content/site";
import { inputCls } from "./forms";

/** Kërkimi injoron shkronjat ë/ç dhe madhësinë: "fushe" gjen "Fushë Kosovë". */
const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/ë/g, "e").replace(/ç/g, "c");

type Props = {
  id: string;
  name: string;
  required?: boolean;
  value?: string;
  onChange?: (v: string) => void;
  placeholder?: string;
};

/**
 * Zgjedhje e komunës me kërkim (në vend të <select>-it të gjatë).
 * Vlera dërgohet me një <input type="hidden" name={name}>; fusha e dukshme
 * mban validimin "required", që hapat e formularit ta kontrollojnë si më parë.
 */
export default function MunicipalitySelect({ id, name, required, value, onChange, placeholder = "Kërkoni komunën…" }: Props) {
  const [own, setOwn] = useState("");
  const selected = value ?? own;
  const [query, setQuery] = useState(selected);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const wrapRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const listId = useId();

  const results = useMemo(() => {
    const q = norm(query.trim());
    if (!q || query === selected) return [...municipalities];
    const starts = municipalities.filter((m) => norm(m).startsWith(q));
    const has = municipalities.filter((m) => !norm(m).startsWith(q) && norm(m).includes(q));
    return [...starts, ...has];
  }, [query, selected]);

  const choose = (m: string) => {
    if (value === undefined) setOwn(m);
    onChange?.(m);
    setQuery(m);
    setOpen(false);
  };

  // Teksti i shkruar duhet të jetë një komunë nga lista
  useEffect(() => {
    inputRef.current?.setCustomValidity(required && query !== selected ? "Zgjidhni komunën nga lista." : "");
  }, [query, selected, required]);

  // Mbajmë tekstin në përputhje kur vlera ndryshon nga jashtë
  useEffect(() => { setQuery(selected); }, [selected]);

  // Pas dërgimit, form.reset() pastron edhe këtë fushë
  useEffect(() => {
    const form = inputRef.current?.form;
    if (!form) return;
    const onReset = () => { setOwn(""); onChange?.(""); setQuery(""); };
    form.addEventListener("reset", onReset);
    return () => form.removeEventListener("reset", onReset);
  }, [onChange]);

  // Mbyllet kur klikohet jashtë
  useEffect(() => {
    if (!open) return;
    const close = (e: PointerEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) { setOpen(false); setQuery(selected); }
    };
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, [open, selected]);

  // Opsioni aktiv mbetet i dukshëm gjatë lëvizjes me tastierë
  useEffect(() => {
    if (open) listRef.current?.querySelector<HTMLElement>(`[data-i="${active}"]`)?.scrollIntoView({ block: "nearest" });
  }, [active, open]);

  function onKey(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "ArrowDown") { e.preventDefault(); if (!open) setOpen(true); setActive((a) => Math.min(a + 1, results.length - 1)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setActive((a) => Math.max(a - 1, 0)); }
    else if (e.key === "Enter") { if (open && results[active]) { e.preventDefault(); choose(results[active]); } }
    else if (e.key === "Escape") { if (open) { e.preventDefault(); setOpen(false); setQuery(selected); } }
  }

  return (
    <div ref={wrapRef} className="relative">
      <input type="hidden" name={name} value={selected} />
      <div className="relative">
        <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-brand-700">
          {selected && query === selected ? <MapPin className="h-[18px] w-[18px]" /> : <Search className="h-[18px] w-[18px]" />}
        </span>
        <input
          ref={inputRef}
          id={id}
          type="text"
          role="combobox"
          aria-expanded={open}
          aria-controls={listId}
          aria-autocomplete="list"
          aria-activedescendant={open && results[active] ? `${listId}-${active}` : undefined}
          autoComplete="off"
          required={required}
          placeholder={placeholder}
          value={query}
          onFocus={(e) => { setOpen(true); setActive(Math.max(0, results.indexOf(selected))); e.currentTarget.select(); }}
          onClick={() => setOpen(true)}
          onChange={(e) => { setQuery(e.target.value); setOpen(true); setActive(0); }}
          onKeyDown={onKey}
          className={`${inputCls} pl-11 pr-20 ${selected && query === selected ? "font-semibold" : ""}`}
        />
        <span className="absolute right-2 top-1/2 flex -translate-y-1/2 items-center">
          {query && (
            <button type="button" aria-label="Pastro komunën" onClick={() => { setQuery(""); if (value === undefined) setOwn(""); onChange?.(""); setOpen(true); inputRef.current?.focus(); }} className="grid h-9 w-9 place-items-center rounded-full text-mute transition hover:bg-sky-50 hover:text-ink">
              <X className="h-4 w-4" />
            </button>
          )}
          <button type="button" tabIndex={-1} aria-hidden onClick={() => { setOpen((o) => !o); inputRef.current?.focus(); }} className="grid h-9 w-9 place-items-center rounded-full text-mute">
            <ChevronDown className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`} />
          </button>
        </span>
      </div>

      {open && (
        <ul
          ref={listRef}
          id={listId}
          role="listbox"
          className="absolute inset-x-0 top-[calc(100%+6px)] z-30 max-h-64 overflow-y-auto overscroll-contain rounded-2xl border border-line bg-white p-1.5 shadow-[0_24px_48px_-20px_rgba(10,34,56,0.35)]"
        >
          {results.length === 0 && <li className="px-4 py-3 text-sm text-mute">Asnjë komunë me “{query}”.</li>}
          {results.map((m, i) => {
            const on = m === selected;
            return (
              <li
                key={m}
                id={`${listId}-${i}`}
                data-i={i}
                role="option"
                aria-selected={on}
                onPointerDown={(e) => e.preventDefault()}
                onClick={() => choose(m)}
                onMouseEnter={() => setActive(i)}
                className={`flex cursor-pointer items-center justify-between rounded-xl px-3.5 py-2.5 text-[0.95rem] ${i === active ? "bg-sky-50" : ""} ${on ? "font-semibold text-brand-700" : "text-ink"}`}
              >
                {m}
                {on && <Check className="h-4 w-4" />}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
