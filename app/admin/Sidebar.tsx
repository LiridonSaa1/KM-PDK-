"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  BookOpen, ExternalLink, GraduationCap, Heart, Home, Images, Mail, Megaphone, MessageCircleQuestion, Newspaper, ShieldCheck, Target, User,
  type LucideIcon,
} from "lucide-react";

type Item = { href: string; label: string; Icon: LucideIcon };
const GROUPS: { title?: string; items: Item[] }[] = [
  { items: [{ href: "/admin", label: "Përmbledhje", Icon: Home }] },
  {
    title: "Nga qytetarët",
    items: [
      { href: "/admin/raportet", label: "Zëri i qytetarëve", Icon: Megaphone },
      { href: "/admin/siguria", label: "Siguria publike", Icon: ShieldCheck },
      { href: "/admin/kontakti", label: "Kontakti", Icon: Mail },
    ],
  },
  {
    title: "Përmbajtja e faqes",
    items: [
      { href: "/admin/permua", label: "Për mua", Icon: User },
      { href: "/admin/vlerat", label: "Vlerat", Icon: Heart },
      { href: "/admin/profili", label: "Profili profesional", Icon: GraduationCap },
      { href: "/admin/programi", label: "Programi im", Icon: Target },
      { href: "/admin/terreni", label: "Në terren", Icon: Images },
      { href: "/admin/pyet", label: "Pyet", Icon: MessageCircleQuestion },
      { href: "/admin/lajmet", label: "Lajmet", Icon: Newspaper },
    ],
  },
];

const isActive = (path: string, href: string) => (href === "/admin" ? path === "/admin" : path.startsWith(href));

/** Menyja e panelit: shirit anësor në kompjuter, rresht që rrëshqet në telefon. */
export default function Sidebar() {
  const path = usePathname();
  const all = GROUPS.flatMap((g) => g.items);

  return (
    <>
      {/* Kompjuter */}
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r border-line bg-white lg:flex">
        <Link href="/admin" className="flex items-center gap-3 px-5 pb-4 pt-5">
          <Image src="/img/logo.webp" alt="Kosovare Murseli" width={2000} height={667} priority className="h-10 w-auto" />
        </Link>
        <nav aria-label="Paneli" className="flex-1 overflow-y-auto px-3 pb-4">
          {GROUPS.map((g, gi) => (
            <div key={gi} className="mt-3 first:mt-0">
              {g.title && <span className="mb-1 block px-3 pt-2 text-[0.68rem] font-bold uppercase tracking-[0.14em] text-mute">{g.title}</span>}
              <ul className="space-y-0.5">
                {g.items.map(({ href, label, Icon }) => {
                  const on = isActive(path, href);
                  return (
                    <li key={href}>
                      <Link href={href} aria-current={on ? "page" : undefined}
                        className={`flex min-h-10 items-center gap-3 rounded-xl px-3 text-sm font-semibold transition ${on ? "bg-brand-800 text-white" : "text-ink hover:bg-sky-50"}`}>
                        <Icon className={`h-[18px] w-[18px] ${on ? "text-sky" : "text-mute"}`} aria-hidden />
                        {label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>
        <a href="/" target="_blank" rel="noopener" className="m-3 flex min-h-10 items-center justify-center gap-2 rounded-xl border border-line text-sm font-semibold text-brand-800 hover:bg-sky-50">
          Shiko faqen <ExternalLink className="h-4 w-4" aria-hidden />
        </a>
        <p className="flex items-center gap-1.5 px-5 pb-4 text-xs text-mute"><BookOpen className="h-3.5 w-3.5" aria-hidden /> Ndryshimet duken menjëherë.</p>
      </aside>

      {/* Telefon dhe tablet */}
      <header className="sticky top-0 z-20 border-b border-line bg-white lg:hidden">
        <div className="flex min-h-14 items-center justify-between gap-3 px-4">
          <Link href="/admin"><Image src="/img/logo.webp" alt="Kosovare Murseli" width={2000} height={667} priority className="h-9 w-auto" /></Link>
          <a href="/" target="_blank" rel="noopener" className="text-sm font-semibold text-brand-700">Shiko faqen →</a>
        </div>
        <nav aria-label="Paneli" className="-mb-px flex gap-1 overflow-x-auto px-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {all.map(({ href, label }) => {
            const on = isActive(path, href);
            return (
              <Link key={href} href={href} aria-current={on ? "page" : undefined}
                className={`whitespace-nowrap border-b-2 px-3 py-3 text-sm font-semibold ${on ? "border-brand-800 text-brand-800" : "border-transparent text-mute"}`}>
                {label}
              </Link>
            );
          })}
        </nav>
      </header>
    </>
  );
}
