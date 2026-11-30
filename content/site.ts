/* =====================================================================
   GJITHË PËRMBAJTJA E FAQES
   Ndryshoni vetëm këtë skedar për tekstet, kontaktet dhe seksionet.
   `sample: true` shfaq etiketën "SHEMBULL"; hiqeni kur të vendosni të dhëna reale.
   ===================================================================== */

/** Ndizni/fikni seksionet: true = shfaqet, false = fshihet */
export const sections = {
  values: true,
  about: true,
  profile: true,
  engagement: true,
  program: true,
  achievements: true,
  report: true,
  events: true,
  poll: true,
  gallery: true,
  news: true,
  volunteer: true,
  quote: true,
  contact: true,
};

export const contact = {
  whatsapp: "", // p.sh. "38344123456" (pa + dhe pa hapësira)
  phone: "", // p.sh. "+383 44 123 456"
  email: "", // p.sh. "info@kosovaremurseli.com"
  address: "", // p.sh. "Rr. Adem Jashari, Kaçanik"
  hours: "Çdo të premte · 10:00 – 14:00",
  facebook: "",
  instagram: "",
  tiktok: "",
};

export const media = {
  /** PNG pa sfond, rreth 900×1100 px – vendoseni te /public/img/ */
  portrait: "",
  assembly: "",
  /** YouTube embed (https://www.youtube.com/embed/ID) ose /video/pse-kandidoj.mp4 */
  heroVideo: "",
};

export const person = {
  firstName: "Kosovare",
  lastName: "Murseli",
  title: "Deputete e Kuvendit të Republikës së Kosovës",
  short: "Deputete · PDK",
  party: "Partia Demokratike e Kosovës",
  tagline: "Për Kaçanikun. Për Kosovën.",
  headline: ["Me punë,", "me besim", "dhe me popullin."],
  intro:
    "E lindur në Kaçanik, me rrënjë patriotike dhe me përkushtim të palëkundur për zhvillim, drejtësi dhe dinjitet njerëzor.",
};

export const nav = [
  { href: "#ballina", label: "Ballina" },
  { href: "#per-mua", label: "Për mua" },
  { href: "#programi", label: "Programi im" },
  { href: "#arritjet", label: "Arritjet" },
  { href: "#raporto", label: "Raporto" },
  { href: "#lajmet", label: "Lajmet" },
  { href: "#kontakti", label: "Kontakti" },
];

export const heroStats = [
  { value: "IX", label: "Legjislatura" },
  { value: "2025", label: "Deputete në Kuvend" },
  { value: "10+", label: "Vite në institucione" },
];

export const values = [
  { icon: "heart", title: "Përkushtim", text: "Përkushtim i sinqertë ndaj qytetarëve dhe zhvillimit të Kaçanikut." },
  { icon: "trend", title: "Zhvillim", text: "Ekonomi e fortë, investime dhe punë për të rinjtë." },
  { icon: "scale", title: "Dinjitet", text: "Drejtësi, barazi dhe transparencë." },
  { icon: "users", title: "Njerëzit", text: "Njerëzit në qendër të çdo politike." },
] as const;

export const about = {
  lead: "Përvojë, arsim dhe përkushtim në shërbim të qytetarëve.",
  text: [
    "E lindur më 15 gusht 1990 në Doganaj të Kaçanikut, vajzë e veteranit të UÇK-së (Brigada 162 \"Agim Bajrami\").",
    "Kam kryer studimet Bachelor dhe Master në Ekonomi në Universitetin e Prishtinës, kam studiuar Drejtësi dhe Shkenca Politike, dhe jam doktorante në Ekonomi në Universitetin e Osijekut, Kroaci.",
  ],
  facts: [
    { k: "Lindja", v: "15.08.1990 · Doganaj, Kaçanik" },
    { k: "Arsimi", v: "Bachelor & Master në Ekonomi, UP" },
    { k: "Doktorata", v: "Ekonomi · Universiteti i Osijekut" },
    { k: "Detyra aktuale", v: "Deputete, Legjislatura IX" },
  ],
};

export const education = [
  { y: "2011", t: "Bachelor në Ekonomi", s: "Universiteti i Prishtinës" },
  { y: "2014", t: "Master në Ekonomi", s: "Universiteti i Prishtinës" },
  { y: "UP", t: "Studime në Drejtësi", s: "Universiteti i Prishtinës" },
  { y: "UP", t: "Studime në Shkenca Politike", s: "Universiteti i Prishtinës" },
  { y: "PhD", t: "Doktorante në Ekonomi", s: "Universiteti i Osijekut, Kroaci" },
];

export const career = [
  { y: "2016", t: "Zyrtare në ATK", s: "Zbatimi i Ligjit për faljen e borxheve" },
  { y: "2018", t: "Asistente e Zëvendësministrit, MASHT", s: "Anëtare e Këshillit Komunal për Siguri në Bashkësi, Kaçanik" },
  { y: "BQK", t: "Agjente e licencuar e sigurimeve", s: "Banka Qendrore e Kosovës" },
  { y: "MSH", t: "Analiste e Lartë e Buxhetit", s: "Ministria e Shëndetësisë" },
  { y: "Sot", t: "Analiste e Lartë e Buxhetit", s: "Prokurimi i pajisjeve ushtarake, Ministria e Mbrojtjes", now: true },
];

export const extras = [
  { icon: "shield", t: "Angazhimi në sigurinë publike", s: "Vullnetare me OSBE-në dhe Policinë e Kosovës. Ka kryesuar këshilla të sigurisë, është trajnere e licencuar dhe ka realizuar projekte me OSBE-në dhe Ambasadën Norvegjeze." },
  { icon: "landmark", t: "Praktika", s: "Oda e Avokatëve (1 vit), Gjykata Themelore në Prishtinë, MTI, PTK, si dhe seminare e trajnime të shumta." },
] as const;

export const engagement = [
  { y: "2016", t: "Kuvendi Rinor i Kosovës", s: "Deputete e Kuvendit Rinor të Kosovës." },
  { y: "2025", t: "Kuvendi i Republikës së Kosovës", s: "Deputete në Legjislaturën IX, me Partinë Demokratike të Kosovës." },
  { y: "Sot", t: "Këshilli Drejtues i PDK-së", s: "Anëtare e Këshillit Drejtues të Partisë Demokratike të Kosovës." },
];

export const program = [
  { icon: "briefcase", t: "Punësimi i të rinjve", p: "Të rinjtë largohen nga Kaçaniku për mungesë vendesh pune.", s: "Praktika të paguara me bizneset lokale, grante për ndërmarrje të reja dhe trajnime profesionale.", steps: ["Hartimi i programit të praktikave", "Fondi për ndërmarrjet e reja", "Qendër trajnimi profesional"], d: "2026 – 2028", sample: true },
  { icon: "road", t: "Infrastruktura", p: "Rrugë të pashtruara, ujë i ndërprerë dhe ndriçim i mangët në fshatra.", s: "Fonde kapitale për rrugë, ujësjellës dhe ndriçim publik, me listë prioritetesh publike.", steps: ["Lista publike e prioriteteve", "Lobim për buxhet kapital", "Raportim publik çdo 6 muaj"], d: "2026 – 2027", sample: true },
  { icon: "health", t: "Shëndetësia", p: "Mungesë specialistësh dhe barnash esenciale në QKMF.", s: "Specialistë me orar rotativ në Kaçanik dhe furnizim i rregullt me barna.", steps: ["Marrëveshje me QKUK", "Orar rotativ i specialistëve", "Monitorim i barnave esenciale"], d: "2026 – 2027", sample: true },
  { icon: "sprout", t: "Bujqësia", p: "Fermerët kanë vështirësi me tregun dhe ujitjen.", s: "Subvencione për fermerët e vegjël, pika grumbullimi dhe sisteme ujitjeje.", steps: ["Pika grumbullimi në Kaçanik", "Grante për ujitje", "Lidhje me tregjet"], d: "2026 – 2028", sample: true },
  { icon: "school", t: "Arsimi", p: "Shkolla me kushte të dobëta dhe pa kabinete moderne.", s: "Renovim i shkollave në fshatra dhe kabinete të shkencës e teknologjisë.", steps: ["Vlerësimi i gjendjes së shkollave", "Renovimi sipas prioritetit", "Kabinete STEM"], d: "2026 – 2028", sample: true },
  { icon: "globe", t: "Diaspora", p: "Mërgimtarët ndeshen me burokraci dhe kanë pak kanale për të investuar.", s: "Sportel informimi gjatë verës dhe lehtësi konkrete për investimet nga diaspora.", steps: ["Sportel veror informimi", "Udhëzues për investime", "Rrjet i diasporës së Kaçanikut"], d: "Çdo verë", sample: true },
] as const;

export const achievementStats = [
  { value: 0, label: "Nisma ligjore" },
  { value: 0, label: "Pyetje parlamentare" },
  { value: 0, label: "Fjalime në seancë" },
  { value: 0, label: "Takime në terren" },
];

export type AchievementKind = "nisme" | "pyetje" | "fjalim";
export const achievements: { k: AchievementKind; t: string; d: string; date: string; video?: string; sample?: boolean }[] = [
  { k: "nisme", t: "Nisma për ……", d: "Përshkrimi i shkurtër i nismës dhe statusi i saj.", date: "DD.MM.2025", sample: true },
  { k: "pyetje", t: "Pyetje për ministrin e Infrastrukturës për rrugën ……", d: "Çka u pyet dhe çfarë përgjigjeje u mor.", date: "DD.MM.2025", sample: true },
  { k: "fjalim", t: "Fjalimi në seancë plenare për ……", d: "Përmbledhje e fjalimit në një fjali.", date: "DD.MM.2025", sample: true },
];

export const villages = [
  "Kaçanik (qyteti)", "Kaçanik i Vjetër", "Biçec", "Doganaj", "Dubravë", "Gajre", "Ivajë",
  "Kotlinë", "Nikaj", "Rakovicë", "Runjevë", "Slivovë", "Stagovë", "Tjetër / Diaspora",
];

export const reportCategories = [
  { v: "Rrugë", icon: "road" }, { v: "Ujë", icon: "droplet" }, { v: "Ndriçim", icon: "bulb" },
  { v: "Shkolla", icon: "school" }, { v: "Shëndetësi", icon: "health" }, { v: "Tjetër", icon: "plus" },
] as const;

export const beforeAfter = [
  { t: "Rruga në fshatin ……", s: "Raportuar më …… · Zgjidhur më ……", before: "", after: "", sample: true },
  { t: "Ndriçimi në lagjen ……", s: "Raportuar më …… · Zgjidhur më ……", before: "", after: "", sample: true },
];

/** Data në format VVVV-MM-DD. Takimet e kaluara fshihen automatikisht. */
export const events = [
  { date: "2026-12-04", place: "Doganaj", desc: "Takim me banorët te shkolla e fshatit", time: "18:00", sample: true },
  { date: "2026-12-05", place: "Zyra në Kaçanik", desc: "Ditë e hapur, ejani pa termin", time: "10:00 – 14:00", sample: true },
  { date: "2026-12-08", place: "Stagovë", desc: "Takim me të rinjtë", time: "17:00", sample: true },
];

export const poll = {
  question: "Cili është prioriteti nr. 1 për Kaçanikun?",
  options: ["Rrugët dhe infrastruktura", "Punësimi i të rinjve", "Shëndetësia", "Uji dhe kanalizimi", "Bujqësia", "Arsimi"],
};

export const gallery = [
  { src: "", cap: "Takim me banorët" }, { src: "", cap: "Në terren" }, { src: "", cap: "Me të rinjtë" },
  { src: "", cap: "Ditë e hapur në zyrë" }, { src: "", cap: "Me fermerët" }, { src: "", cap: "Në Kuvend" },
];

export const news = [
  { cat: "Terren", t: "Takim me banorët e Doganajt për rrugën e fshatit", d: "Banorët paraqitën kërkesat për shtrimin e rrugës kryesore. U ra dakord për hapat e radhës me komunën.", date: "DD.MM.2026", img: "", link: "#", sample: true },
  { cat: "Kuvend", t: "Pyetje parlamentare për shëndetësinë në Kaçanik", d: "Kërkova nga Ministria e Shëndetësisë afat të qartë për specialistët në QKMF Kaçanik.", date: "DD.MM.2026", img: "", link: "#", sample: true },
  { cat: "Rinia", t: "Bashkëbisedim me të rinjtë për punësimin", d: "Të rinjtë ndanë idetë e tyre për praktika dhe biznese të reja në Kaçanik.", date: "DD.MM.2026", img: "", link: "#", sample: true },
];

export const volunteerRoles = ["Terren", "Rrjete sociale", "Foto/Video", "Evente", "Vëzhgues"];
