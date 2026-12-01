import type { Metadata, Viewport } from "next";
import { Inter, Montserrat } from "next/font/google";
import { media, person } from "@/content/site";
import { readContent } from "@/lib/content-store";
import { ContactProvider } from "@/components/ContactContext";
import "./globals.css";

const montserrat = Montserrat({ subsets: ["latin", "latin-ext"], weight: ["500", "600", "700", "800", "900"], variable: "--font-montserrat", display: "swap" });
const inter = Inter({ subsets: ["latin", "latin-ext"], variable: "--font-inter", display: "swap" });

const SITE = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
const description = "Kosovare Murseli, deputete e Kuvendit të Republikës së Kosovës (PDK). Programi, lajmet dhe kontakti i drejtpërdrejtë me qytetarët.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: `${person.firstName} ${person.lastName} – ${person.title}`, template: `%s · ${person.firstName} ${person.lastName}` },
  description,
  openGraph: { type: "website", locale: "sq_AL", title: `${person.firstName} ${person.lastName} – ${person.tagline}`, description, images: media.portrait ? [media.portrait] : undefined },
  alternates: { canonical: "/" },
};
export const viewport: Viewport = { themeColor: "#0a2238", width: "device-width", initialScale: 1 };

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const contact = (await readContent("contact"));
  const ld = {
    "@context": "https://schema.org", "@type": "Person", name: `${person.firstName} ${person.lastName}`, jobTitle: person.title,
    affiliation: { "@type": "PoliticalParty", name: person.party }, birthPlace: "Doganaj, Kaçanik",
    sameAs: [contact.facebook, contact.instagram, contact.tiktok].filter(Boolean),
  };
  return (
    <html lang="sq" className={`${montserrat.variable} ${inter.variable}`}>
      <body>
        <ContactProvider value={contact}>{children}</ContactProvider>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />
      </body>
    </html>
  );
}
