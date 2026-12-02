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
  security: true, // "Siguria publike" – kërkesat e FSK-së, Policisë, zjarrfikësve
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
  { href: "#siguria", label: "Siguria" },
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
    { y: "Sot", k: "Tani", t: "Analiste e buxhetit dhe doktorante", s: "Anëtare e Këshillit Drejtues të PDK-së, Analiste e Lartë e Buxhetit në Ministrinë e Mbrojtjes dhe doktorante në Ekonomi në Universitetin e Osijekut." },
  ],
  text: [
    "E lindur më 15 gusht 1990 në Doganaj të Kaçanikut, vajzë e veteranit të UÇK-së (Brigada 162 \"Agim Bajrami\").",
    "Në vitin 2011 përfundova studimet Bachelor në Ekonomi në Universitetin e Prishtinës, ndërsa në vitin 2014 Masterin e Shkencave në Ekonomi. Krahas ekonomisë, ndoqa studimet në Fakultetin Juridik dhe në Fakultetin Filozofik (Shkenca Politike), dhe jam në përfundim të doktoraturës në Ekonomi në Universitetin e Osijekut, Kroaci.",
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
    { v: "PhD", k: "në Ekonomi, në përfundim" },
  ],
  work: [
    { y: "Sot", t: "Analiste e Lartë e Buxhetit", s: "Ministria e Mbrojtjes", d: "Buxheti dhe prokurimi i pajisjeve ushtarake. Njëkohësisht deputete në Legjislaturën IX dhe anëtare e Këshillit Drejtues të PDK-së.", now: true },
    { y: "MSH", t: "Analiste e Lartë e Buxhetit", s: "Ministria e Shëndetësisë", d: "Planifikimi dhe analiza e buxhetit të sektorit shëndetësor." },
    { y: "BQK", t: "Agjente e licencuar e sigurimeve", s: "Banka Qendrore e Kosovës", d: "Licencë profesionale e lëshuar nga Banka Qendrore e Kosovës." },
    { y: "2018", t: "Asistente e Zëvendësministrit", s: "MASHT", d: "Njëkohësisht anëtare e Këshillit Komunal për Siguri në Bashkësi në Kaçanik." },
    { y: "2016", t: "Zyrtare", s: "Administrata Tatimore e Kosovës", d: "Punë në zbatimin e Ligjit për faljen e borxheve. Po atë vit, deputete e Kuvendit Rinor të Kosovës." },
  ],
  edu: [
    { y: "Në përfundim", t: "Doktoratë në Ekonomi", s: "Universiteti i Osijekut, Kroaci", d: "Aktualisht është në përfundim të studimeve të doktoraturës në Ekonomi në Universitetin e Osijekut në Kroaci.", now: true },
    { y: "2014", t: "Master i Shkencave në Ekonomi", s: "Universiteti i Prishtinës", d: "Në vitin 2014 përfundoi Masterin e Shkencave në Ekonomi në Universitetin e Prishtinës." },
    { y: "2011", t: "Bachelor në Ekonomi", s: "Universiteti i Prishtinës", d: "Në vitin 2011 përfundoi studimet Bachelor në Ekonomi në Universitetin e Prishtinës." },
    { y: "UP", t: "Drejtësi dhe Shkenca Politike", s: "Fakulteti Juridik dhe Fakulteti Filozofik, UP", d: "Krahas ekonomisë, ajo ndoqi edhe studimet në Fakultetin Juridik dhe në Fakultetin Filozofik, Departamenti i Shkencave Politike, në Universitetin e Prishtinës." },
  ],
};

export const extras = [
  { icon: "shield", t: "Angazhimi në sigurinë publike", s: "Përvoja e saj shtrihet edhe në fushën e sigurisë publike, ku ka bashkëpunuar me OSBE-në, Policinë e Kosovës dhe Ambasadën e Norvegjisë. Ka qenë e angazhuar në projekte dhe iniciativa për forcimin e sigurisë dhe të institucioneve të Republikës së Kosovës." },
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

/** "Programi im": 7 fushat strategjike. tags = çka përfshin fusha (dalin si etiketa); short = emri në panelin e mbyllur në kompjuter. */
export const program = [
  { icon: "trend", t: "Ekonomia dhe Biznesi", short: "Ekonomia", s: "Investimet, ndërmarrësia dhe zhvillimi ekonomik.", tags: ["Investimet", "Ndërmarrësia", "Zhvillimi ekonomik"] },
  { icon: "school", t: "Arsimi, Shkenca, Rinia dhe Inovacioni", short: "Arsimi", s: "Shkollat, universitetet, studentët dhe teknologjia.", tags: ["Shkollat", "Universitetet", "Studentët", "Teknologjia"] },
  { icon: "health", t: "Shëndetësia dhe Mirëqenia Sociale", short: "Shëndetësia", s: "Shërbimet shëndetësore, familjet dhe kategoritë sociale.", tags: ["Shërbimet shëndetësore", "Familjet", "Kategoritë sociale"] },
  { icon: "shield", t: "Siguria dhe Mbrojtja", short: "Siguria", s: "FSK-ja, Policia, siguria publike dhe mbrojtja civile.", tags: ["FSK-ja", "Policia", "Siguria publike", "Mbrojtja civile"] },
  { icon: "road", t: "Infrastruktura, Mjedisi dhe Zhvillimi Rural", short: "Infrastruktura", s: "Rrugët, uji, energjia, bujqësia dhe mjedisi.", tags: ["Rrugët", "Uji", "Energjia", "Bujqësia", "Mjedisi"] },
  { icon: "scale", t: "Drejtësia, Qeverisja dhe të Drejtat e Qytetarëve", short: "Drejtësia", s: "Drejtësia, transparenca, barazia dhe të drejtat e njeriut.", tags: ["Drejtësia", "Transparenca", "Barazia", "Të drejtat e njeriut"] },
  { icon: "globe", t: "Diaspora, Kultura dhe Diplomacia", short: "Diaspora", s: "Mërgata, investimet e diasporës, ruajtja e lidhjeve me vendlindjen, kultura dhe diplomacia qytetare.", tags: ["Mërgata", "Investimet e diasporës", "Lidhjet me vendlindjen", "Kultura", "Diplomacia qytetare"] },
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
  { v: "Ekonomi", icon: "trend", s: "Papunësia, bizneset, pagat dhe investimet" },
  { v: "Arsim", icon: "school", s: "Shkollat, universitetet, bursat dhe kushtet për nxënësit" },
  { v: "Shëndetësi", icon: "health", s: "Spitalet, pritjet, barnat dhe shërbimet mjekësore" },
  { v: "Siguri", icon: "shield", s: "Policia, FSK, siguria publike, zjarrfikësit dhe emergjencat" },
  { v: "Infrastrukturë", icon: "road", s: "Rrugët, uji, kanalizimi, rryma dhe ndriçimi" },
  { v: "Sociale dhe të drejtat", icon: "users", s: "Pensionet, ndihmat sociale, të drejtat e grave dhe personat me aftësi të kufizuara" },
  { v: "Diaspora", icon: "globe", s: "Dokumentet, pronat, investimet, shërbimet konsullore dhe çështjet e mërgimtarëve" },
  { v: "Tjetër", icon: "plus", s: "" },
] as const;

/** Seksioni "Siguria publike": kush mund të shkruajë dhe për çka. */
export const security = {
  title: "Për ata që",
  accent: "na ruajnë.",
  lead: "Pjesëtarë të FSK-së, Policisë, zjarrfikës dhe familjarët tuaj: më shkruani për kushtet e punës, pagat, karrierën apo çdo shqetësim tjetër. Çdo kërkesë e çoj te institucioni përgjegjës.",
  promises: [
    { icon: "lock", t: "Konfidenciale", s: "Kërkesën e lexoj vetë me ekipin tim. Nuk u jepet eprorëve as palëve të treta pa pëlqimin tuaj." },
    { icon: "eyeoff", t: "Emri nuk është i detyrueshëm", s: "Mjafton një numër telefoni që t'ju kthej përgjigje." },
    { icon: "phone", t: "Përgjigje në telefon", s: "Ju kontaktoj sapo ta kem shqyrtuar kërkesën." },
  ],
  services: [
    { v: "FSK", s: "Ushtarë dhe oficerë", icon: "shield" },
    { v: "Policia", s: "Zyrtarë policorë", icon: "siren" },
    { v: "Zjarrfikës", s: "Zjarrfikës dhe emergjenca", icon: "flame" },
    { v: "Familjar", s: "Familjarë të pjesëtarëve", icon: "users" },
    { v: "Tjetër", s: "Shërbime të tjera sigurie", icon: "plus" },
  ],
  types: [
    "Kushtet e punës", "Pagat dhe kompensimet", "Gradimi dhe karriera", "Pajisjet dhe uniformat",
    "Trajnimet", "Sigurimi shëndetësor", "Pensioni", "Ankesë", "Propozim", "Tjetër",
  ],
};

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
  options: ["Rrugët dhe infrastruktura", "Rinia", "Shëndetësia", "Uji dhe kanalizimi", "Bujqësia", "Arsimi"],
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
