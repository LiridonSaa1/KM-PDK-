import { sections } from "@/content/site";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import { About, Engagement, Profile, Values } from "@/components/Story";
import Program from "@/components/Program";
import Achievements from "@/components/Achievements";
import Report from "@/components/Report";
import { EventsPoll, Gallery, News } from "@/components/Community";
import { Contact, Floating, Footer, Quote, Volunteer } from "@/components/Connect";

export default function Home() {
  const s = sections;
  return (
    <>
      <Header />
      <main>
        <Hero />
        {s.values && <Values />}
        {s.about && <About />}
        {s.profile && <Profile />}
        {s.engagement && <Engagement />}
        {s.program && <Program />}
        {s.achievements && <Achievements />}
        {s.report && <Report />}
        <EventsPoll />
        {s.gallery && <Gallery />}
        {s.news && <News />}
        {s.volunteer && <Volunteer />}
        {s.quote && <Quote />}
        {s.contact && <Contact />}
      </main>
      <Footer />
      <Floating />
    </>
  );
}
