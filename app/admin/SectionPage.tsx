import { defaultContent, readContent } from "@/lib/content-store";
import SectionEditor from "./SectionEditor";
import { SECTIONS, type SectionKey } from "./schemas";
import { Shell } from "./ui";

/** Faqja e panelit për një seksion me tekst (Për mua, Vlerat, Profili, Programi). */
export default async function SectionPage({ section }: { section: SectionKey }) {
  const def = SECTIONS[section];
  const value = await readContent(section);
  return (
    <Shell title={def.title} intro={def.intro}>
      <a href={`/${def.anchor}`} target="_blank" rel="noopener" className="-mt-3 inline-block text-sm font-semibold text-brand-700 hover:underline">Shiko seksionin në faqe →</a>
      <SectionEditor section={section} initial={value} defaults={defaultContent(section)} />
    </Shell>
  );
}
