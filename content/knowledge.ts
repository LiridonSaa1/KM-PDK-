/* =====================================================================
   BAZA E NJOHURIVE PËR ASISTENTIN "PYETNI PËR KOSOVAREN"
   Burimi: "Përmbledhje paraprake – Kosovare Murseli / AI Knowledge Base" (dokument pune).
   Ai dokument thotë vetë se faktet duhen kontrolluar kundrejt burimeve origjinale.

   status:
     "media"       = raportuar nga media; asistenti e thotë si "sipas [burimi], [data]"
     "verifikuar"  = kontrolluar me burim zyrtar (ndryshojeni kur ta verifikoni)
   publish: false  = NUK i jepet asistentit derisa ta verifikoni (p.sh. numrat e votave te KQZ)
   keys            = fjalë kyçe (pa ë/ç) që e lidhin pyetjen me këtë hyrje
   ===================================================================== */

export type KnowledgeItem = {
  topic: string;
  text: string;
  source: string;
  date: string; // "VVVV-MM-DD", "VVVV-MM" ose "" kur nuk dihet
  status: "media" | "verifikuar";
  publish: boolean;
  keys: string[];
};

export const knowledge: KnowledgeItem[] = [
  {
    topic: "Prejardhja dhe familja",
    text: "Në një publikim elektoral është përmendur lidhja e saj familjare me veteranin e UÇK-së Izjah Murseli, si dhe rëndësia që ajo u kushton familjeve të dëshmorëve dhe sakrificës së luftës.",
    source: "publikim elektoral",
    date: "",
    status: "media",
    publish: true,
    keys: ["familj", "baba", "babai", "prind", "veteran", "uck", "izjah", "deshmor", "brigad"],
  },
  {
    topic: "Angazhimi për qytetarët dhe familjet e dëshmorëve",
    text: "Pas nominimit për deputete ka folur për punën me nder e përkushtim, shërbimin ndaj qytetarëve, mbështetjen për familjet e dëshmorëve dhe mundësitë për jetë dinjitoze në Kosovë.",
    source: "Epoka e Re",
    date: "2025-01-04",
    status: "media",
    publish: true,
    keys: ["nominim", "dinjitet", "premtim", "zotim", "pse kandid", "mesazh"],
  },
  {
    topic: "Institucionet dhe ekonomia",
    text: "Në një intervistë ka folur për stabilitetin institucional, moskonstituimin e Kuvendit, kontrollin parlamentar, gjendjen ekonomike dhe përgjegjësinë institucionale.",
    source: "FrontOnline",
    date: "2025-06-04",
    status: "media",
    publish: true,
    keys: ["ekonomi", "institucion", "stabilitet", "kontroll parlamentar", "economy"],
  },
  {
    topic: "Qëndrimi ndaj PDK-së",
    text: "Ka mohuar spekulimet për kalim në Lëvizjen Vetëvendosje dhe ka deklaruar se i qëndron besnike PDK-së dhe elektoratit të saj. Ka sqaruar se fotografia pranë Albin Kurtit gjatë homazheve në Kaçanik nuk nënkuptonte ndryshim politik.",
    source: "Ballkani.info (9 prill 2025) dhe Ekonomia Online (29 qershor 2025)",
    date: "", // datat janë te burimi
    status: "media",
    publish: true,
    keys: ["pdk", "vetevendosje", "vv", "kurti", "kalim", "kalon", "besnik", "party"],
  },
  {
    topic: "Paga e deputetes dhe bllokada parlamentare",
    text: "Ka shprehur pakënaqësi për pamundësinë e ushtrimit normal të mandatit gjatë mosfunksionimit të Kuvendit dhe e ka përshkruar pagën e deputetit si përgjegjësi, jo privilegj.",
    source: "Epoka e Re, duke cituar një intervistë për Radio Evropa e Lirë",
    date: "2025-07-09",
    status: "media",
    publish: true,
    keys: ["pag", "rrog", "privilegj", "bllokad", "moskonstituim", "salary"],
  },
  {
    topic: "Vota për Kryetarin e Kuvendit",
    text: "Ka deklaruar se nuk e ka votuar Dimal Bashën për Kryetar të Kuvendit, me arsyetimin e maturisë, përgjegjësisë dhe respektit ndaj historisë së Kosovës dhe sakrificës së luftës çlirimtare.",
    source: "Drenica Online",
    date: "2025-12",
    status: "media",
    publish: true,
    keys: ["dimal", "basha", "kryetar", "speaker"],
  },
  {
    topic: "Kuvendi",
    text: "Është zgjedhur deputete në zgjedhjet e 9 shkurtit 2025 dhe është regjistruar në Grupin Parlamentar të PDK-së në Legjislaturën IX. Ende nuk ka listë të verifikuar të komisioneve, ligjeve, amendamenteve, iniciativave, pyetjeve parlamentare dhe votimeve të saj.",
    source: "informacion paraprak",
    date: "2025-02-09",
    status: "media",
    publish: true,
    keys: ["kuvend", "deputet", "legjislatur", "zgjedh"],
  },
  {
    topic: "Rezultatet zgjedhore",
    text: "Numri i votave i raportuar nga një burim jozyrtar: 2019 – 6,103; 2021 – 6,004; shkurt 2025 – 15,124; dhjetor 2025 – 15,163.",
    source: "burim jozyrtar (duhet verifikuar te KQZ)",
    date: "",
    status: "media",
    publish: false, // ndryshojeni në true vetëm pasi t'i krahasoni me rezultatet e certifikuara te kqz-ks.org
    keys: ["vota", "votat", "rezultat", "kqz"],
  },
];
