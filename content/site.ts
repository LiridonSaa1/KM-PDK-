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
  achievements: false, // "Çka kam bërë në Kuvend" – e fshehur
  report: true,
  events: false, // kalendari "Ku jam këtë javë" – i fshehur
  poll: false, // sondazhi "Cili është prioriteti nr. 1" – i fshehur
  gallery: true,
  ask: true, // "Pyetni për Kosovaren" – përgjigje nga content/knowledge.ts dhe site.ts (pa AI)
  news: true,
  volunteer: false, // "Bëhu vullnetar" – i fshehur
  quote: false, // "Përkushtim. Përvojë. Profesionalizëm. Përgjegjësi." – i fshehur
  contact: true,
};

export const contact = {
  whatsapp: "38345876590", // pa + dhe pa hapësira
  viber: "38345876590", // pa + dhe pa hapësira
  phone: "+383 45 876 590",
  email: "kosovaremurseli25@gmail.com",
  address: "", // p.sh. "Rr. Nëna Terezë, Prishtinë"
  hours: "Çdo të premte · 10:00 – 14:00",
  facebook: "https://www.facebook.com/share/1EHSGKYbpb/",
  instagram: "https://www.instagram.com/kosovare.murseli",
  tiktok: "https://www.tiktok.com/@kosovare.murseli",
};

export const media = {
  /** PNG pa sfond, rreth 900×1100 px – vendoseni te /public/img/ */
  portrait: "/img/kosovare-murseli.webp",
  assembly: "/img/kosovare-murseli-kuvend.webp",
  /** YouTube embed (https://www.youtube.com/embed/ID) ose /video/pse-kandidoj.mp4 */
  heroVideo: "",
};

export const person = {
  firstName: "Kosovare",
  lastName: "Murseli",
  title: "Deputete e Kuvendit të Republikës së Kosovës",
  short: "Deputete · PDK",
  party: "Partia Demokratike e Kosovës",
  tagline: "Për Kosovën. Për qytetarët.",
  headline: ["Me punë,", "me besim", "dhe me popullin."],
  intro:
    "E lindur në Kaçanik, me rrënjë patriotike dhe me përkushtim të palëkundur për zhvillimin, drejtësinë dhe dinjitetin e çdo qytetari në Kosovë.",
};

export const nav = [
  { href: "#ballina", label: "Ballina" },
  { href: "#per-mua", label: "Për mua" },
  { href: "#programi", label: "Programi im" },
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
  { icon: "heart", title: "Përkushtim", text: "Përkushtim i sinqertë ndaj qytetarëve dhe zhvillimit të Kosovës." },
  { icon: "trend", title: "Zhvillim", text: "Ekonomi e fortë, investime dhe punë për të rinjtë." },
  { icon: "scale", title: "Dinjitet", text: "Drejtësi, barazi dhe transparencë." },
  { icon: "users", title: "Njerëzit", text: "Njerëzit në qendër të çdo politike." },
] as const;

export const about = {
  lead: "Përvojë, arsim dhe përkushtim në shërbim të qytetarëve.",
  /** Seksioni "Për mua": titulli, hyrja dhe rrugëtimi në vite (hapi i fundit = sot) */
  title: "Nga Doganaj i Kaçanikut",
  accent: "deri në Kuvendin e Kosovës.",
  intro:
    "Vajzë e veteranit të UÇK-së (Brigada 162 \"Agim Bajrami\"), ekonomiste dhe doktorante në Ekonomi në Universitetin e Osijekut. Mbi një dekadë në shërbim publik.",
  timeline: [
    { y: "1990", k: "Lindja", t: "Lindur në Doganaj të Kaçanikut", s: "Më 15 gusht 1990, në një familje patriotike: vajzë e veteranit të UÇK-së, Brigada 162 \"Agim Bajrami\"." },
    { y: "2011", k: "Bachelor", t: "Bachelor në Ekonomi", s: "Universiteti i Prishtinës. Më pas edhe studime në Drejtësi dhe Shkenca Politike." },
    { y: "2014", k: "Master", t: "Master në Ekonomi", s: "Universiteti i Prishtinës." },
    { y: "2016", k: "Shërbimi publik", t: "Zyrtare në ATK dhe deputete e Kuvendit Rinor", s: "Punë në zbatimin e Ligjit për faljen e borxheve, dhe deputete e Kuvendit Rinor të Kosovës." },
    { y: "2018", k: "MASHT", t: "Asistente e Zëvendësministrit, MASHT", s: "Njëkohësisht anëtare e Këshillit Komunal për Siguri në Bashkësi në Kaçanik." },
    { y: "2025", k: "Kuvendi", t: "Deputete e Kuvendit të Republikës së Kosovës", s: "Në Legjislaturën IX, me Partinë Demokratike të Kosovës." },
    { y: "Sot", k: "Tani", t: "Deputete, analiste e buxhetit dhe doktorante", s: "Anëtare e Këshillit Drejtues të PDK-së, Analiste e Lartë e Buxhetit në Ministrinë e Mbrojtjes dhe doktorante në Ekonomi në Universitetin e Osijekut." },
  ],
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

/** Seksioni "Profili profesional": skedat Përvoja / Arsimi. Rreshti i parë hapet vetë; `now: true` = etiketa me ngjyrë. */
export const profile = {
  intro: "Ekonomiste me mbi një dekadë në administratën publike, nga tatimet dhe arsimi te buxheti i mbrojtjes.",
  stats: [
    { v: "10+", k: "vite në institucione" },
    { v: "PhD", k: "në Ekonomi, në vazhdim" },
  ],
  work: [
    { y: "Sot", t: "Analiste e Lartë e Buxhetit", s: "Ministria e Mbrojtjes", d: "Buxheti dhe prokurimi i pajisjeve ushtarake. Njëkohësisht deputete në Legjislaturën IX dhe anëtare e Këshillit Drejtues të PDK-së.", now: true },
    { y: "MSH", t: "Analiste e Lartë e Buxhetit", s: "Ministria e Shëndetësisë", d: "Planifikimi dhe analiza e buxhetit të sektorit shëndetësor." },
    { y: "BQK", t: "Agjente e licencuar e sigurimeve", s: "Banka Qendrore e Kosovës", d: "Licencë profesionale e lëshuar nga Banka Qendrore e Kosovës." },
    { y: "2018", t: "Asistente e Zëvendësministrit", s: "MASHT", d: "Njëkohësisht anëtare e Këshillit Komunal për Siguri në Bashkësi në Kaçanik." },
    { y: "2016", t: "Zyrtare", s: "Administrata Tatimore e Kosovës", d: "Punë në zbatimin e Ligjit për faljen e borxheve. Po atë vit, deputete e Kuvendit Rinor të Kosovës." },
  ],
  edu: [
    { y: "Në vazhdim", t: "Doktoratë në Ekonomi", s: "Universiteti i Osijekut, Kroaci", d: "Studime doktorale në Ekonomi.", now: true },
    { y: "2014", t: "Master në Ekonomi", s: "Universiteti i Prishtinës", d: "Studime master në Ekonomi." },
    { y: "2011", t: "Bachelor në Ekonomi", s: "Universiteti i Prishtinës", d: "Studime themelore në Ekonomi." },
    { y: "UP", t: "Drejtësi dhe Shkenca Politike", s: "Universiteti i Prishtinës", d: "Studime plotësuese që i japin bazë juridike dhe politike punës në Kuvend." },
  ],
};

export const extras = [
  { icon: "shield", t: "Angazhimi në sigurinë publike", s: "Vullnetare me OSBE-në dhe Policinë e Kosovës. Ka kryesuar këshilla të sigurisë, është trajnere e licencuar dhe ka realizuar projekte me OSBE-në dhe Ambasadën Norvegjeze." },
  { icon: "landmark", t: "Praktika", s: "Oda e Avokatëve (1 vit), Gjykata Themelore në Prishtinë, MTI, PTK, si dhe seminare e trajnime të shumta." },
] as const;

/** Teksti i shkurtër te "Angazhimi qytetar dhe politik" */
export const engagementIntro = "Nga Kuvendi Rinor te Kuvendi i Republikës: çdo hap me më shumë përgjegjësi.";

/** Çdo hap del më i lartë se i mëparshmi; i fundit merr etiketën "Aktualisht". */
export const engagement = [
  { y: "2016", t: "Kuvendi Rinor i Kosovës", s: "Deputete e Kuvendit Rinor të Kosovës." },
  { y: "2025", t: "Kuvendi i Republikës së Kosovës", s: "Deputete në Legjislaturën IX, me Partinë Demokratike të Kosovës." },
  { y: "Sot", t: "Këshilli Drejtues i PDK-së", s: "Anëtare e Këshillit Drejtues të Partisë Demokratike të Kosovës." },
];

export const program = [
  { icon: "briefcase", t: "Punësimi i të rinjve", p: "Të rinjtë largohen nga Kosova për mungesë vendesh pune.", s: "Praktika të paguara me bizneset në të gjitha komunat, grante për ndërmarrje të reja dhe trajnime profesionale.", steps: ["Hartimi i programit të praktikave", "Fondi për ndërmarrjet e reja", "Qendër trajnimi profesional"], d: "2026 – 2028", sample: true },
  { icon: "road", t: "Infrastruktura", p: "Rrugë të pashtruara, ujë i ndërprerë dhe ndriçim i mangët në shumë fshatra të Kosovës.", s: "Fonde kapitale për rrugë, ujësjellës dhe ndriçim publik, me listë prioritetesh publike.", steps: ["Lista publike e prioriteteve", "Lobim për buxhet kapital", "Raportim publik çdo 6 muaj"], d: "2026 – 2027", sample: true },
  { icon: "health", t: "Shëndetësia", p: "Mungesë specialistësh dhe barnash esenciale në QKMF-të anembanë vendit.", s: "Specialistë me orar rotativ në komunat më të vogla dhe furnizim i rregullt me barna.", steps: ["Marrëveshje me QKUK", "Orar rotativ i specialistëve", "Monitorim i barnave esenciale"], d: "2026 – 2027", sample: true },
  { icon: "sprout", t: "Bujqësia", p: "Fermerët kanë vështirësi me tregun dhe ujitjen.", s: "Subvencione për fermerët e vegjël, pika grumbullimi dhe sisteme ujitjeje.", steps: ["Pika grumbullimi rajonale", "Grante për ujitje", "Lidhje me tregjet"], d: "2026 – 2028", sample: true },
  { icon: "school", t: "Arsimi", p: "Shkolla me kushte të dobëta dhe pa kabinete moderne.", s: "Renovim i shkollave në të gjitha komunat dhe kabinete të shkencës e teknologjisë.", steps: ["Vlerësimi i gjendjes së shkollave", "Renovimi sipas prioritetit", "Kabinete STEM"], d: "2026 – 2028", sample: true },
  { icon: "globe", t: "Diaspora", p: "Mërgimtarët ndeshen me burokraci dhe kanë pak kanale për të investuar.", s: "Sportel informimi gjatë verës dhe lehtësi konkrete për investimet nga diaspora.", steps: ["Sportel veror informimi", "Udhëzues për investime", "Rrjet i diasporës kosovare"], d: "Çdo verë", sample: true },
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

/** 38 komunat e Republikës së Kosovës */
export const municipalities = [
  "Deçan", "Dragash", "Drenas", "Ferizaj", "Fushë Kosovë", "Gjakovë", "Gjilan", "Graçanicë",
  "Hani i Elezit", "Istog", "Junik", "Kaçanik", "Kamenicë", "Klinë", "Kllokot", "Leposaviq",
  "Lipjan", "Malishevë", "Mamushë", "Mitrovicë e Jugut", "Mitrovicë e Veriut", "Novobërdë",
  "Obiliq", "Partesh", "Pejë", "Podujevë", "Prishtinë", "Prizren", "Rahovec", "Ranillug",
  "Shtërpcë", "Shtime", "Skënderaj", "Suharekë", "Viti", "Vushtrri", "Zubin Potok", "Zveçan",
  "Tjetër / Diaspora",
];

export const reportCategories = [
  { v: "Rrugë", icon: "road" }, { v: "Ujë", icon: "droplet" }, { v: "Ndriçim", icon: "bulb" },
  { v: "Shkolla", icon: "school" }, { v: "Shëndetësi", icon: "health" }, { v: "Tjetër", icon: "plus" },
] as const;

/** "Si funksionon" te seksioni i raportimit. replyTime p.sh. "3 ditë pune"; bosh = nuk shfaqet afati. */
export const reportInfo = { replyTime: "" };

/** Raste "Problemi → Zgjidhja". Shfaqen vetëm ato që kanë foto para dhe pas.
    reported / solved: data VVVV-MM-DD (llogaritet sa ditë u desh). */
export const beforeAfter: { t: string; s?: string; reported?: string; solved?: string; before: string; after: string; sample?: boolean }[] = [
  { t: "Rruga në fshatin ……", reported: "", solved: "", before: "", after: "", sample: true },
  { t: "Ndriçimi në lagjen ……", reported: "", solved: "", before: "", after: "", sample: true },
];

/** Data në format VVVV-MM-DD. Takimet e kaluara fshihen automatikisht. */
export const events = [
  { date: "2026-12-04", place: "Prizren", desc: "Takim me qytetarët dhe bizneset lokale", time: "18:00", sample: true },
  { date: "2026-12-05", place: "Zyra në Prishtinë", desc: "Ditë e hapur, ejani pa termin", time: "10:00 – 14:00", sample: true },
  { date: "2026-12-08", place: "Ferizaj", desc: "Takim me të rinjtë", time: "17:00", sample: true },
];

export const poll = {
  question: "Cili është prioriteti nr. 1 për Kosovën?",
  options: ["Rrugët dhe infrastruktura", "Punësimi i të rinjve", "Shëndetësia", "Uji dhe kanalizimi", "Bujqësia", "Arsimi"],
};

export const gallery = [
  { src: "", cap: "Takim me banorët" }, { src: "", cap: "Në terren" }, { src: "", cap: "Me të rinjtë" },
  { src: "", cap: "Ditë e hapur në zyrë" }, { src: "", cap: "Me fermerët" }, { src: "", cap: "Në Kuvend" },
];

export const news = [
  { cat: "Terren", t: "Takim me banorët për infrastrukturën në fshatra", d: "Banorët paraqitën kërkesat për shtrimin e rrugëve. U ra dakord për hapat e radhës me komunën dhe ministrinë.", date: "DD.MM.2026", img: "", link: "#", sample: true },
  { cat: "Kuvend", t: "Pyetje parlamentare për shëndetësinë parësore", d: "Kërkova nga Ministria e Shëndetësisë afat të qartë për specialistët në QKMF-të e komunave.", date: "DD.MM.2026", img: "", link: "#", sample: true },
  { cat: "Rinia", t: "Bashkëbisedim me të rinjtë për punësimin", d: "Të rinjtë ndanë idetë e tyre për praktika dhe biznese të reja në Kosovë.", date: "DD.MM.2026", img: "", link: "#", sample: true },
];

export const volunteerRoles = ["Terren", "Rrjete sociale", "Foto/Video", "Evente", "Vëzhgues"];
