"use client";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowRight, ArrowUp, ChevronLeft, ExternalLink, Globe, Loader2, Newspaper, RotateCcw, MessagesSquare } from "lucide-react";
import { person } from "@/content/site";
import { Reveal, SectionHead } from "./ui";

type WebLink = { title: string; url: string };
/** web: përgjigje nga AI me kërkim në internet (lib/ai.ts), me linqet e burimeve */
type Msg = { role: "user" | "assistant"; content: string; source?: string; links?: WebLink[]; web?: boolean };

const SUGGESTIONS = [
  "Nga është Kosovare Murseli?",
  "Ku ka studiuar?",
  "Çfarë ka thënë për pagën e deputetit?",
  "Si mund ta kontaktoj?",
];

/* ---------------- Pyet për Kosovaren (baza e faqes; AI me internet kur baza s'ka përgjigje) ---------------- */
export default function AskMe() {
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  // Në mobile biseda hapet në ekran të plotë (në desktop klasat max-md: nuk kanë efekt)
  const [open, setOpen] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  // Mbaj pamjen te mesazhi i fundit gjatë përgjigjes
  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, open]);

  // Ekrani i plotë në mobile: blloko lëvizjen e faqes poshtë dhe mbyll me Escape
  useEffect(() => {
    if (!open || !window.matchMedia("(max-width: 767px)").matches) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  async function ask(question: string) {
    const q = question.trim();
    if (!q || busy) return;
    setOpen(true);
    const history: Msg[] = [...messages, { role: "user", content: q }];
    setMessages([...history, { role: "assistant", content: "" }]);
    setInput("");
    setBusy(true);
    let reply: Msg = { role: "assistant", content: "Lidhja dështoi. Provoni përsëri pas pak." };
    try {
      // Së pari baza e njohurive (paneli admin › Pyet); kur s'ka përgjigje, AI me kërkim në internet
      const [res] = await Promise.all([
        fetch("/api/ask", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ q }) }),
        new Promise((r) => setTimeout(r, 350)), // vonesë e shkurtër që biseda të duket natyrale
      ]);
      const a = (await res.json()) as { text?: string; source?: string; links?: WebLink[]; web?: boolean };
      if (a.text) reply = { role: "assistant", content: a.text, source: a.source, links: a.links, web: a.web };
    } catch {}
    setMessages([...history, reply]);
    setBusy(false);
    inputRef.current?.focus();
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    ask(input);
  }

  return (
    <section id="pyet" className="bg-brand-800 py-24 text-white md:py-32">
      <div className="container-x">
        <div className="grid items-start gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
          <SectionHead dark n="07" eyebrow="Pyet" title="Pyetni për" accent={`${person.firstName}n.`} lead="Asistenti përgjigjet për biografinë, arsimin, punën dhe deklaratat e saj publike, duke treguar burimin dhe datën. Nuk është vetë deputetja." />

          <Reveal
            delay={0.1}
            className={`flex flex-col overflow-hidden bg-paper text-ink shadow-[0_40px_80px_-40px_rgba(0,0,0,0.45)] ${
              open ? "max-md:fixed max-md:inset-0 max-md:z-[60] max-md:h-dvh max-md:rounded-none max-md:shadow-none md:rounded-[2rem]" : "rounded-3xl md:rounded-[2rem]"
            }`}
          >
            <div className={`flex items-center gap-3 border-b px-4 py-3.5 md:px-6 md:py-4 ${open ? "max-md:border-brand-800 max-md:bg-brand-800 max-md:px-2 max-md:py-2.5 max-md:text-white" : ""} border-line bg-white`}>
              {open && (
                <button type="button" onClick={() => setOpen(false)} aria-label="Kthehu te faqja" className="grid h-11 w-11 shrink-0 place-items-center rounded-xl transition hover:bg-white/10 md:hidden">
                  <ChevronLeft className="h-6 w-6" />
                </button>
              )}
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-sky text-brand-800"><MessagesSquare className="h-4 w-4" /></span>
              <span className="min-w-0 leading-tight">
                <b className={`block font-display text-sm text-brand-800 ${open ? "max-md:text-[0.95rem] max-md:text-white" : ""}`}>
                  {open ? <><span className="md:hidden">Pyetni për {person.firstName}n</span><span className="max-md:hidden">Asistenti i faqes</span></> : "Asistenti i faqes"}
                </b>
                <span className={`text-xs text-mute ${open ? "max-md:text-sky-100" : ""}`}>
                  {open ? <><span className="md:hidden">Asistenti i faqes · nuk është vetë deputetja</span><span className="max-md:hidden">Përgjigjet nga informacioni i publikuar</span></> : "Përgjigjet nga informacioni i publikuar"}
                </span>
              </span>
            </div>
            {/* Mesazhet */}
            <div ref={listRef} aria-live="polite" className={`flex max-h-[440px] flex-col gap-4 overflow-y-auto p-4 md:min-h-[300px] md:p-8 ${open ? "max-md:max-h-none max-md:min-h-0 max-md:flex-1 max-md:px-3.5 max-md:py-5" : ""}`}>
              {messages.length === 0 ? (
                <div className="my-auto flex flex-col items-stretch gap-3 md:items-start md:gap-5">
                  <span className="flex items-center gap-3">
                    <span className="hidden h-11 w-11 place-items-center rounded-2xl bg-sky text-brand-800 md:grid"><MessagesSquare className="h-5 w-5" /></span>
                    <b className="font-display text-[1.05rem] text-brand-800 md:text-lg">Çfarë doni të dini?</b>
                  </span>
                  <div className="flex flex-col gap-2 md:flex-row md:flex-wrap">
                    {SUGGESTIONS.map((s) => (
                      <button key={s} type="button" onClick={() => ask(s)} className="flex min-h-[52px] items-center justify-between gap-3 rounded-2xl border border-line bg-white px-3.5 py-3 text-left text-[0.95rem] font-medium leading-snug text-ink transition hover:border-sky hover:bg-sky-50 md:min-h-11 md:rounded-full md:px-4 md:py-0 md:text-sm">
                        {s}
                        <ArrowRight className="h-[18px] w-[18px] shrink-0 text-brand md:hidden" aria-hidden="true" />
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                messages.map((m, i) =>
                  m.role === "user" ? (
                    <p key={i} className="max-w-[85%] self-end whitespace-pre-line rounded-2xl rounded-br-md bg-brand-800 px-4 py-3 text-white">{m.content}</p>
                  ) : (
                    <div key={i} className="flex max-w-[92%] items-start gap-3 self-start">
                      <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-sky text-brand-800"><MessagesSquare className="h-4 w-4" /></span>
                      <div className="rounded-2xl rounded-tl-md border border-line bg-white px-4 py-3 leading-relaxed text-ink">
                        {m.content ? (
                          <>
                            <p className="whitespace-pre-line">{m.content}</p>
                            {m.source && (
                              <p className={`mt-2.5 inline-flex max-w-full items-start gap-1.5 rounded-2xl px-2.5 py-1.5 text-xs font-semibold leading-snug ${m.web ? "bg-amber-50 text-amber-800" : "bg-sky-100 text-brand-800"}`}>
                                {m.web ? <Globe className="mt-px h-3.5 w-3.5 shrink-0" aria-hidden="true" /> : <Newspaper className="mt-px h-3.5 w-3.5 shrink-0" aria-hidden="true" />}
                                <span>{m.source}</span>
                              </p>
                            )}
                            {!!m.links?.length && (
                              <span className="mt-2 flex flex-wrap gap-1.5">
                                {m.links.map((l) => (
                                  <a key={l.url} href={l.url} target="_blank" rel="noopener noreferrer nofollow" className="inline-flex items-center gap-1 rounded-full border border-line px-2.5 py-1 text-xs font-medium text-brand-800 transition hover:border-sky hover:bg-sky-50">
                                    {l.title} <ExternalLink className="h-3 w-3" aria-hidden="true" />
                                  </a>
                                ))}
                              </span>
                            )}
                          </>
                        ) : <span className="inline-flex items-center gap-2 text-mute"><Loader2 className="h-4 w-4 animate-spin" /> Duke kërkuar…</span>}
                      </div>
                    </div>
                  ),
                )
              )}
            </div>

            {/* Fusha e pyetjes */}
            <form onSubmit={onSubmit} className={`border-t border-line bg-white p-3 md:p-4 ${open ? "max-md:pb-[max(0.75rem,env(safe-area-inset-bottom))]" : ""}`}>
              {/* Pyetje të tjera, me lëvizje anash (vetëm në mobile kur ka bisedë) */}
              {messages.length > 0 && (
                <div className="-mx-3 mb-2.5 flex gap-2 overflow-x-auto px-3 pb-0.5 [scrollbar-width:none] md:hidden">
                  {SUGGESTIONS.map((s) => (
                    <button key={s} type="button" onClick={() => ask(s)} disabled={busy} className="min-h-10 shrink-0 whitespace-nowrap rounded-full border border-line bg-sky-50 px-3.5 text-sm font-medium text-brand-800 transition disabled:opacity-40">
                      {s}
                    </button>
                  ))}
                </div>
              )}
              <div className="flex items-end gap-2">
                <label htmlFor="pyet-input" className="sr-only">Pyetja juaj</label>
                <textarea
                  ref={inputRef}
                  id="pyet-input"
                  rows={1}
                  maxLength={600}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); ask(input); } }}
                  placeholder="Shkruani pyetjen tuaj…"
                  className="max-h-32 min-h-12 flex-1 resize-none rounded-2xl border border-line bg-paper px-4 py-3 text-base text-ink md:text-[0.97rem] outline-none transition placeholder:text-ink/40 focus:border-brand focus:ring-4 focus:ring-brand/15"
                />
                {messages.length > 0 && (
                  <button type="button" onClick={() => setMessages([])} disabled={busy} aria-label="Fillo nga e para" className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl text-mute transition hover:bg-sky-50 hover:text-ink disabled:opacity-40">
                    <RotateCcw className="h-5 w-5" />
                  </button>
                )}
                <button type="submit" disabled={busy || !input.trim()} aria-label="Dërgo pyetjen" className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-brand-800 text-white transition hover:brightness-110 disabled:opacity-40">
                  {busy ? <Loader2 className="h-5 w-5 animate-spin" /> : <ArrowUp className="h-5 w-5" />}
                </button>
              </div>
              <p className="mt-2 px-1 text-xs text-mute">
                <span className="max-md:hidden">Përgjigjet merren nga informacioni i publikuar në këtë faqe; kur aty s'ka, nga interneti me linkun e burimit. Mos shkruani të dhëna personale.</span>
                <span className="md:hidden">{open ? "Mos shkruani të dhëna personale." : "Përgjigjet vijnë nga informacioni i publikuar, me burim dhe datë. Mos shkruani të dhëna personale."}</span>
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
