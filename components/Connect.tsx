"use client";
import { useEffect, useState } from "react";
import { ArrowRight, ArrowUp, Check, Mail, MapPin, MessageCircle } from "lucide-react";
import { nav, person, sections, volunteerRoles } from "@/content/site";
import { useContact } from "./ContactContext";
import { mailLink, socials, viberLink, waLink } from "@/lib/links";
import { Reveal, SectionHead, Social } from "./ui";
import MunicipalitySelect from "./MunicipalitySelect";
import { Field, Honeypot, Privacy, Status, SubmitButton, inputCls, useSubmit } from "./forms";

/* ---------------- Vullnetar ---------------- */
export function Volunteer() {
  const { state, error, submit } = useSubmit("volunteer");
  return (
    <section id="vullnetar" className="grain relative overflow-hidden bg-gradient-to-br from-brand-700 via-brand-800 to-navy py-24 text-white md:py-32">
      <div aria-hidden className="grid-lines absolute inset-0 opacity-50" />
      <div className="container-x relative grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionHead dark n="08" eyebrow="Bëhu vullnetar" title="Kosova ndryshon" accent="me ty." lead="Je i ri apo e re dhe do të kontribuosh? Bashkohu ekipit në terren, në rrjete sociale ose në organizim." />
          <Reveal className="-mt-4 grid gap-3 sm:grid-cols-2">
            {["Takime derë më derë", "Foto, video dhe rrjete sociale", "Organizim eventesh", "Vëzhgues në ditën e zgjedhjeve"].map((t) => (
              <div key={t} className="flex items-center gap-3 rounded-2xl bg-white/10 p-4 backdrop-blur"><span className="grid h-7 w-7 place-items-center rounded-full bg-sky text-navy"><Check className="h-4 w-4" /></span><span className="text-sm font-medium">{t}</span></div>
            ))}
          </Reveal>
        </div>
        <Reveal delay={0.1}>
          <form noValidate onSubmit={(e) => submit(e)} className="relative space-y-5 rounded-[2rem] bg-white p-7 text-ink shadow-2xl md:p-9">
            <Honeypot />
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Emri dhe mbiemri" htmlFor="v-emri"><input id="v-emri" name="emri" required autoComplete="name" className={inputCls} /></Field>
              <Field label="Telefoni" htmlFor="v-tel"><input id="v-tel" name="telefoni" type="tel" required autoComplete="tel" className={inputCls} /></Field>
            </div>
            <Field label="Komuna" htmlFor="v-komuna">
              <MunicipalitySelect id="v-komuna" name="komuna" required />
            </Field>
            <Field label="Si mund të ndihmosh?">
              <div className="flex flex-wrap gap-2">
                {volunteerRoles.map((r) => (
                  <label key={r} className="cursor-pointer">
                    <input type="checkbox" name="ndihma" value={r} className="peer sr-only" />
                    <span className="block rounded-full border-2 border-line px-4 py-2 text-sm font-semibold transition peer-checked:border-brand peer-checked:bg-sky-50 peer-checked:text-brand-700 peer-focus-visible:ring-2 peer-focus-visible:ring-brand">{r}</span>
                  </label>
                ))}
              </div>
            </Field>
            <Privacy text="Të dhënat përdoren vetëm për organizimin e vullnetarëve dhe fshihen me kërkesën tuaj." />
            <SubmitButton sending={state === "sending"}>Dua të ndihmoj <ArrowRight className="h-4 w-4" /></SubmitButton>
            <Status state={state} error={error} ok="Faleminderit! Do t'ju kontaktojmë brenda pak ditësh." />
          </form>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- Fjalia ---------------- */
export function Quote() {
  const words = ["Përkushtim.", "Përvojë.", "Profesionalizëm.", "Përgjegjësi."];
  return (
    <section className="bg-white py-20 md:py-28">
      <div className="container-x text-center">
        <Reveal>
          <p className="font-display text-[clamp(2rem,6vw,4.6rem)] font-black uppercase leading-[1.02] tracking-tight">
            {words.map((w, i) => <span key={w} className={i === 2 ? "text-transparent [-webkit-text-stroke:2px_#2e96d2]" : i % 2 ? "text-brand" : "text-navy"}>{w} </span>)}
          </p>
          <p className="mt-6 text-mute">{person.firstName} {person.lastName} · {person.title}</p>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- Kanalet e kontaktit (shfaqen në footer) ---------------- */
function useContactRows() {
  const contact = useContact();
  return [
    { icon: <Social kind="whatsapp" className="h-4 w-4" />, k: "WhatsApp", v: contact.phone || "+383 4X XXX XXX", href: waLink(contact) as string | undefined },
    { icon: <MessageCircle className="h-4 w-4" />, k: "Viber", v: contact.phone || "+383 4X XXX XXX", href: viberLink(contact) },    { icon: <Mail className="h-4 w-4" />, k: "Email", v: contact.email || "info@kosovaremurseli.com", href: mailLink(contact) },
    // Adresa shfaqet vetëm kur plotësohet contact.address te content/site.ts
    ...(contact.address ? [{ icon: <MapPin className="h-4 w-4" />, k: "Adresa e zyrës", v: contact.address, href: undefined }] : []),  ];
}

/* ---------------- Kontakti ---------------- */
export function Contact() {
  const { state, error, submit } = useSubmit("contact");
  return (
    <section id="kontakti" className="bg-paper py-24 md:py-32">
      <div className="container-x">
        <SectionHead n="09" eyebrow="Kontakti" title="Na" accent="kontaktoni." lead="Zyra ime është e hapur për çdo qytetar. Shkruani, telefononi ose ejani." />
        <div className="mx-auto max-w-3xl">
          <Reveal>
            <form noValidate onSubmit={(e) => submit(e)} className="relative space-y-5 rounded-[2rem] border border-line bg-white p-7 shadow-[0_40px_80px_-50px_rgba(10,34,56,0.5)] md:p-9">
              <Honeypot />
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Emri dhe mbiemri" htmlFor="c-emri"><input id="c-emri" name="emri" required autoComplete="name" className={inputCls} /></Field>
                <Field label="Email" htmlFor="c-email"><input id="c-email" name="email" type="email" required autoComplete="email" className={inputCls} /></Field>
                <Field label="Numri i telefonit" htmlFor="c-tel"><input id="c-tel" name="telefoni" type="tel" autoComplete="tel" className={inputCls} /></Field>
                <Field label="Profesioni" htmlFor="c-prof"><input id="c-prof" name="profesioni" className={inputCls} /></Field>
                <Field label="Komuna" htmlFor="c-komuna"><MunicipalitySelect id="c-komuna" name="komuna" /></Field>
                <Field label="Fshati / lagjja" htmlFor="c-fshati"><input id="c-fshati" name="fshati" className={inputCls} /></Field>
              </div>
              <Field label="Mesazhi" htmlFor="c-msg"><textarea id="c-msg" name="mesazhi" required rows={5} className={inputCls} /></Field>
              <label className="flex items-start gap-3 text-sm text-ink/70"><input type="checkbox" name="njoftime" value="po" className="mt-0.5 h-4 w-4 shrink-0 accent-[var(--color-brand)]" />Dua të marr njoftime me email për takimet dhe aktivitetet.</label>
              <Privacy text="Të dhënat tuaja përdoren vetëm për t'iu përgjigjur mesazhit (dhe për njoftime, nëse e keni zgjedhur) dhe nuk u shiten palëve të treta." />
              <SubmitButton sending={state === "sending"}>Dërgo mesazhin <ArrowRight className="h-4 w-4" /></SubmitButton>
              <Status state={state} error={error} ok="Mesazhi u dërgua. Faleminderit!" />
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Footer ---------------- */
export function Footer() {
  const contact = useContact();
  const rows = useContactRows();
  return (
    <footer className="grain relative overflow-hidden bg-[#155982] pt-20 text-white/80">
      <div className="container-x relative">
        <div className="grid gap-12 border-b border-white/10 pb-14 md:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <p className="font-display text-[clamp(1.8rem,3.5vw,2.6rem)] font-black leading-tight text-white">{person.tagline}</p>
            <p className="mt-4 max-w-sm">{person.title}, Legjislatura IX · {person.party} · Republika e Kosovës.</p>
            <div className="mt-6 flex gap-2">
              {socials(contact).map((s) => <a key={s.k} href={s.href} aria-label={s.label} className="grid h-11 w-11 place-items-center rounded-xl bg-white/[0.07] transition hover:bg-brand hover:text-white"><Social kind={s.k} className="h-[18px] w-[18px]" /></a>)}
            </div>
          </div>
          <div>
            <h4 className="mb-4 font-display text-xs font-bold uppercase tracking-[0.18em] text-white">Lidhjet</h4>
            <ul className="space-y-2.5">{nav.map((n) => <li key={n.href}><a href={n.href} className="transition hover:text-sky">{n.label}</a></li>)}</ul>
          </div>
          <div>
            <h4 className="mb-4 font-display text-xs font-bold uppercase tracking-[0.18em] text-white">Qytetarët</h4>
            <ul className="space-y-2.5">
              {sections.report && <li><a href="#raporto" className="hover:text-sky">Raporto një problem</a></li>}
              {sections.events && <li><a href="#takimet" className="hover:text-sky">Takimet</a></li>}
              {sections.volunteer && <li><a href="#vullnetar" className="hover:text-sky">Bëhu vullnetar</a></li>}
              <li><a href="#kontakti" className="hover:text-sky">Privatësia e të dhënave</a></li>
            </ul>
            <h4 className="mb-4 mt-10 font-display text-xs font-bold uppercase tracking-[0.18em] text-white">Kontakti</h4>
            <ul className="space-y-3">
              {rows.map((r) => {
                const inner = (<><span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-white/[0.07] text-white">{r.icon}</span><span className="min-w-0"><small className="block font-display text-[0.6rem] font-bold uppercase tracking-[0.16em] text-white/50">{r.k}</small><span className="block break-words text-sm text-white transition group-hover:text-sky">{r.v}</span></span></>);
                return <li key={r.k}>{r.href
                  ? <a href={r.href} className="group flex items-center gap-3">{inner}</a>
                  : <div className="flex items-center gap-3">{inner}</div>}</li>;
              })}
            </ul>
          </div>
        </div>
        <p aria-hidden className="select-none py-6 text-center font-display text-[clamp(3rem,12vw,10rem)] font-black uppercase leading-none tracking-tighter text-white/[0.04]">Murseli</p>
        <div className="flex flex-wrap justify-between gap-3 border-t border-white/10 py-6 text-xs">
          <span>© {new Date().getFullYear()} {person.firstName} {person.lastName}. Të gjitha të drejtat e rezervuara.</span>
          <span>Të dhënat trajtohen sipas Ligjit për Mbrojtjen e të Dhënave Personale.</span>
        </div>
      </div>
    </footer>
  );
}

/* ---------------- Butonat lundrues ---------------- */
export function Floating() {
  const contact = useContact();
  const [show, setShow] = useState(false);
  useEffect(() => { const f = () => setShow(window.scrollY > 900); f(); window.addEventListener("scroll", f, { passive: true }); return () => window.removeEventListener("scroll", f); }, []);
  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
      <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="Kthehu lart" className={`grid h-11 w-11 place-items-center rounded-full bg-navy text-white shadow-lg transition ${show ? "opacity-100" : "pointer-events-none translate-y-2 opacity-0"}`}><ArrowUp className="h-4 w-4" /></button>
      <a href={waLink(contact)} target={contact.whatsapp ? "_blank" : undefined} rel="noopener" aria-label="Na shkruani në WhatsApp" className="group relative flex h-[60px] items-center gap-3 rounded-full bg-[#25d366] px-4 text-white shadow-[0_16px_40px_-10px_rgba(37,211,102,0.7)]">
        <Social kind="whatsapp" className="h-7 w-7" />
        <span className="hidden pr-1 font-display text-[0.72rem] font-bold uppercase tracking-[0.1em] md:block">Na shkruani</span>
      </a>
    </div>
  );
}
