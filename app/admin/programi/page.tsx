import type { Metadata } from "next";
import SectionPage from "../SectionPage";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Programi im · Paneli", robots: { index: false } };

export default function Page() {
  return <SectionPage section="program" />;
}
