import type { Metadata } from "next";
import SectionPage from "../SectionPage";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Profili profesional · Paneli", robots: { index: false } };

export default function Page() {
  return <SectionPage section="profile" />;
}
