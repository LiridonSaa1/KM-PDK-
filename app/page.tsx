import { sections } from "@/content/site";
import { readContent } from "@/lib/content-store";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import { Engagement, Profile } from "@/components/Story";
import Values from "@/components/Values";
import About from "@/components/About";
import Program from "@/components/Program";
import Achievements from "@/components/Achievements";
import Report from "@/components/Report";
import Security from "@/components/Security";
import AskMe from "@/components/AskMe";
import { EventsPoll, Gallery, News } from "@/components/Community";
import { Contact, Floating, Footer, Quote, Volunteer } from "@/components/Connect";

// Galeria, lajmet dhe rastet para/pas ndryshojnë nga paneli admin: faqja lexohet në çdo kërkesë
export const dynamic = "force-dynamic";

export default async function Home() {
  const s = sections;
  return (
    <>
      <Header />
      <main>
        <Hero />
        {s.values && <Values items={(await readContent("values"))} />}
        {s.about && <About about={(await readContent("about"))} />}
        {s.profile && <Profile profile={(await readContent("profile"))} />}
        {s.engagement && <Engagement />}
        {s.program && <Program program={(await readContent("program"))} />}
        {s.achievements && <Achievements />}
        {s.report && <Report cases={(await readContent("cases"))} />}
        {s.security && <Security data={await readContent("security")} />}
        <EventsPoll />
        {s.gallery && <Gallery items={(await readContent("gallery"))} />}
        {s.ask && <AskMe />}
        {s.news && <News items={(await readContent("news"))} />}
        {s.volunteer && <Volunteer />}
        {s.quote && <Quote />}
        {s.contact && <Contact />}
      </main>
      <Footer />
      <Floating />
    </>
  );
}
