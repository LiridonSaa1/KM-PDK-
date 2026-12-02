import type { Metadata } from "next";
import SectionPage from "../SectionPage";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Për mua · Paneli", robots: { index: false } };

export default function Page() {
  return <SectionPage section="about" />;
}
