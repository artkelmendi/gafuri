/**
 * Burimet e verifikuara për përmbajtjen e faqes.
 *
 * `rightsStatus` i referohet të drejtës për ripublikimin e medias, jo
 * saktësisë së faktit. Çdo fotografi/video kërkon miratim nga pronari para
 * publikimit, përveç materialeve me licencë të dokumentuar veçmas.
 */

export const SOURCE_REVIEW_DATE = "2026-08-02" as const;

export type RightsStatus =
  | "requires-owner-confirmation"
  | "generated-for-project"
  | "licensed-stock"
  | "not-applicable";

export type SourceKind =
  | "owner-supplied-brand-asset"
  | "owner-supplied-business-information"
  | "official-instagram-profile"
  | "official-instagram-reel"
  | "official-profile-map-link"
  | "independent-editorial-source"
  | "licensed-stock-photo"
  | "generated-visual";

export type SourceAccessStatus = "verified" | "created";

export interface SourceRecord {
  id: string;
  title: string;
  kind: SourceKind;
  url?: string;
  checkedOn: typeof SOURCE_REVIEW_DATE;
  accessStatus: SourceAccessStatus;
  verifies: readonly string[];
  localAssets?: readonly string[];
  rightsStatus: RightsStatus;
  rightsNote: string;
  notes?: readonly string[];
}

const reelUrl = (code: string) =>
  `https://www.instagram.com/autodekorgafuri/reel/${code}/` as const;

export const sourceManifest = [
  {
    id: "owner-logo",
    title: "Logoja e dhënë nga pronari",
    kind: "owner-supplied-brand-asset",
    checkedOn: SOURCE_REVIEW_DATE,
    accessStatus: "verified",
    verifies: [
      "Shkrimin e identitetit: GAFURI",
      "Nënshkrimin: AUTO DEKOR",
      "Shënimin: since 1991",
      "Kornizën, kreshtën me kalë dhe motivin me shirita diagonalë",
    ],
    localAssets: [
      "/brand/gafuri-logo-original.png",
      "/brand/gafuri-logo-clean-white.png",
      "/brand/gafuri-crest-clean-white.png",
    ],
    rightsStatus: "requires-owner-confirmation",
    rightsNote:
      "Pronari duhet të konfirmojë të drejtën për përdorimin e logos dhe publikimin e varianteve të restauruara.",
    notes: [
      "Skedari original ruhet pa ndryshime te /public/brand/gafuri-logo-original.png.",
      "Dy skedarët e tjerë janë derivate të pastruara nga materiali i dhënë, jo identitete të reja.",
    ],
  },
  {
    id: "owner-opening-hours",
    title: "Orari i dhënë nga pronari",
    kind: "owner-supplied-business-information",
    checkedOn: SOURCE_REVIEW_DATE,
    accessStatus: "verified",
    verifies: [
      "Ditët e punës për të dy lokacionet: Hënë–Shtunë",
      "Orarin për të dy lokacionet: 08:00–18:00",
    ],
    rightsStatus: "not-applicable",
    rightsNote:
      "Ky është informacion biznesi i dhënë drejtpërdrejt nga pronari; nuk përmban media për ripublikim.",
    notes: [
      "Informacioni u dha në këtë projekt më 2 gusht 2026.",
      "Orari i dhënë nga pronari zëvendëson intervalin 09:00–19:00 që shfaqej për lokacionin e dytë në profilin zyrtar.",
    ],
  },
  {
    id: "instagram-profile",
    title: "Profili zyrtar në Instagram — @autodekorgafuri",
    kind: "official-instagram-profile",
    url: "https://www.instagram.com/autodekorgafuri/",
    checkedOn: SOURCE_REVIEW_DATE,
    accessStatus: "verified",
    verifies: [
      "Emrin GAFURI Auto Dekor",
      "Numrin e telefonit +383 49 390 008",
      "Lokacionin Rruga B. Lajqi (afër Gorenjes) dhe orarin 08:00–18:00",
      "Lokacionin Rruga Eliot L. Engel (Rrethi i Dulisë) dhe orarin 09:00–19:00",
      "Pejë, Kosovë si qyteti i operimit",
    ],
    rightsStatus: "requires-owner-confirmation",
    rightsNote:
      "Faktet publike mund të citohen; ripublikimi i çdo fotografie të profilit kërkon konfirmim nga pronari.",
    notes: [
      "Profili nuk përcakton ditët e javës; orari aktual Hënë–Shtunë, 08:00–18:00 u dha drejtpërdrejt nga pronari.",
      "Profili nuk u përdor si provë për WhatsApp, garanci, stok, performancë ose autorizim nga marka të treta.",
    ],
  },
  {
    id: "apple-maps-bio-pin",
    title: "Linku Apple Maps në biografinë e profilit zyrtar",
    kind: "official-profile-map-link",
    url: "https://maps.apple.com/?address=Orfej%20Berisha%202%E2%80%9312%2C%20Peja&ll=42.655247%2C20.292391&q=Orfej%20Berisha%202%E2%80%9312&t=m",
    checkedOn: SOURCE_REVIEW_DATE,
    accessStatus: "verified",
    verifies: [
      "Ekzistencën e një pin-i të publikuar në bio me tekstin Orfej Berisha 2–12, Peja",
      "Koordinatat e linkut: 42.655247, 20.292391",
    ],
    rightsStatus: "requires-owner-confirmation",
    rightsNote:
      "Pronari duhet të konfirmojë se cili lokacion duhet përdorur për drejtim dhe metadata lokale.",
    notes: [
      "Teksti i pin-it nuk përputhet me dy adresat e shkruara në profil.",
      "Ky pin nuk duhet të lidhet automatikisht me asnjërin lokacion pa konfirmim të pronarit.",
    ],
  },
  {
    id: "telegrafi-autodekor-1991",
    title: "Telegrafi — profili i karrierës së Denis Gafurit",
    kind: "independent-editorial-source",
    url: "https://telegrafi.com/libraria-dukagjini-18-dhjetor-promovon-librin-suksesi-ne-shitje/",
    checkedOn: SOURCE_REVIEW_DATE,
    accessStatus: "verified",
    verifies: [
      "Se karriera e Denis Gafurit nisi në vitin 1991 si bashkëthemelues dhe drejtor i N.T. AutoDekor",
      "Mbështetje e pavarur për shënimin since 1991 në logon e dhënë",
    ],
    rightsStatus: "requires-owner-confirmation",
    rightsNote:
      "Burimi përdoret vetëm për verifikim fakti; teksti dhe fotografia e artikullit nuk ripublikohen.",
    notes: [
      "Artikulli është publikuar më 17 dhjetor 2019.",
      "Nuk përdoret për pretendime të tjera rreth biznesit aktual.",
    ],
  },
  {
    id: "pexels-hero-gclass-14445436",
    title: "Mercedes-Benz G-Class matte-black — Lynxexotics / Pexels",
    kind: "licensed-stock-photo",
    url: "https://www.pexels.com/photo/a-black-mercedes-benz-g-class-14445436/",
    checkedOn: SOURCE_REVIEW_DATE,
    accessStatus: "verified",
    verifies: [
      "Prejardhjen e fotografisë editoriale të përdorur në hero",
      "Disponueshmërinë e fotografisë me rezolucion 5719 × 3813",
    ],
    localAssets: [
      "/images/hero/gafuri-gclass-editorial-desktop.avif",
      "/images/hero/gafuri-gclass-editorial-desktop.webp",
      "/images/hero/gafuri-gclass-editorial-mobile.avif",
      "/images/hero/gafuri-gclass-editorial-mobile.webp",
    ],
    rightsStatus: "licensed-stock",
    rightsNote:
      "Përdoret sipas licencës Pexels; fotografia është vizual editorial dhe nuk paraqitet si projekt i GAFURI.",
    notes: [
      "Licenca: https://www.pexels.com/license/",
      "Variantet lokale përdorin vetëm crop, shkallëzim, mprehje të lehtë dhe kompozim mbi të zezë.",
    ],
  },
  {
    id: "instagram-reel-gclass-2014-2024",
    title: "G-Class 2014 → 2024 — rimodelim i plotë në stil BRABUS",
    kind: "official-instagram-reel",
    url: reelUrl("DRhvRpECPxJ"),
    checkedOn: SOURCE_REVIEW_DATE,
    accessStatus: "verified",
    verifies: [
      "Projektin vizual Mercedes-Benz G-Class nga pamja 2014 në pamjen 2024",
      "Përshkrimin e projektit si rimodelim i plotë në stil BRABUS",
    ],
    localAssets: [
      "/images/projects/gclass-final-front.jpg",
      "/images/projects/gclass-final-front.webp",
      "/images/projects/gclass-final-front.avif",
    ],
    rightsStatus: "requires-owner-confirmation",
    rightsNote:
      "Konfirmoni të drejtën për ripublikimin lokal të pamjeve të reel-it.",
    notes: [
      "Termi BRABUS përshkruan stilin e publikuar në postim; nuk nënkupton autorizim, partneritet ose afiliacion.",
      "Thumbnail-i aktual është frame i veturës në 34.2 sekonda të reel-it; frame-i i vjetër i fasadës nuk përdoret më.",
    ],
  },
  {
    id: "instagram-reel-sq8-rsq8",
    title: "Audi SQ8 → RSQ8 — body kit",
    kind: "official-instagram-reel",
    url: reelUrl("DZujXahI3QJ"),
    checkedOn: SOURCE_REVIEW_DATE,
    accessStatus: "verified",
    verifies: [
      "Projektin e eksterierit Audi SQ8 në stil RSQ8",
      "Përdorimin e një body kit-i në projekt",
    ],
    localAssets: [
      "/images/projects/sq8-rsq8.jpg",
      "/images/projects/sq8-rsq8.webp",
    ],
    rightsStatus: "requires-owner-confirmation",
    rightsNote:
      "Konfirmoni të drejtën për ripublikimin lokal të pamjeve të reel-it.",
  },
  {
    id: "instagram-reel-a7-rs7",
    title: "Audi A7 → RS7",
    kind: "official-instagram-reel",
    url: reelUrl("DZSgje9IHmQ"),
    checkedOn: SOURCE_REVIEW_DATE,
    accessStatus: "verified",
    verifies: ["Projektin e transformimit vizual Audi A7 në stil RS7"],
    localAssets: [
      "/images/projects/a7-rs7.jpg",
      "/images/projects/a7-rs7.webp",
      "/images/projects/a7-rs7-hq.jpg",
      "/images/projects/a7-rs7-hq.webp",
      "/images/projects/a7-rs7-hq.avif",
    ],
    rightsStatus: "requires-owner-confirmation",
    rightsNote:
      "Konfirmoni të drejtën për ripublikimin lokal të pamjeve të reel-it.",
  },
  {
    id: "instagram-reel-eclass-amg63",
    title: "Mercedes-Benz E-Class 2016 → AMG 63 2022",
    kind: "official-instagram-reel",
    url: reelUrl("DbOuPByoz2X"),
    checkedOn: SOURCE_REVIEW_DATE,
    accessStatus: "verified",
    verifies: [
      "Projektin Mercedes-Benz E-Class 2016 në pamje AMG 63 të vitit 2022",
      "Pamjet para/pas dhe fazat vizuale të transformimit",
    ],
    localAssets: [
      "/images/projects/eclass-amg63.jpg",
      "/images/projects/eclass-amg63.webp",
      "/images/projects/eclass-amg63-after.png",
      "/images/projects/eclass-stage-05.png",
      "/images/projects/eclass-stage-05.webp",
      "/images/projects/eclass-stage-12.png",
      "/images/projects/eclass-stage-12.webp",
      "/images/projects/eclass-stage-19.png",
      "/images/projects/eclass-stage-19.webp",
      "/images/projects/eclass-before-desktop.avif",
      "/images/projects/eclass-before-desktop.webp",
      "/images/projects/eclass-before-mobile.avif",
      "/images/projects/eclass-before-mobile.webp",
      "/images/projects/eclass-after-desktop.avif",
      "/images/projects/eclass-after-desktop.webp",
      "/images/projects/eclass-after-mobile.avif",
      "/images/projects/eclass-after-mobile.webp",
    ],
    rightsStatus: "requires-owner-confirmation",
    rightsNote:
      "Konfirmoni të drejtën për ripublikimin lokal të pamjeve dhe frame-ve të reel-it.",
    notes: [
      "Termi AMG përdoret vetëm si përshkrim i pamjes së konvertimit; nuk nënkupton autorizim ose afiliacion.",
      "Nuk bëhet asnjë pretendim për ndryshim të motorit ose performancës.",
    ],
  },
  {
    id: "instagram-reel-rs4-grille",
    title: "Grilë Audi RS4, 2020–2025",
    kind: "official-instagram-reel",
    url: reelUrl("DbG5PvQoX0k"),
    checkedOn: SOURCE_REVIEW_DATE,
    accessStatus: "verified",
    verifies: ["Produktin grilë për Audi RS4", "Vitet e deklaruara 2020–2025"],
    localAssets: [
      "/images/projects/rs4-grille.jpg",
      "/images/projects/rs4-grille.webp",
    ],
    rightsStatus: "requires-owner-confirmation",
    rightsNote:
      "Konfirmoni të drejtën për ripublikimin lokal të fotografisë së produktit.",
  },
  {
    id: "instagram-reel-gclass-carbon-wheel",
    title: "Timon karboni për Mercedes-Benz G-Class 2025",
    kind: "official-instagram-reel",
    url: reelUrl("DbEcPifIoO1"),
    checkedOn: SOURCE_REVIEW_DATE,
    accessStatus: "verified",
    verifies: [
      "Produktin timon me elemente karboni për Mercedes-Benz G-Class",
      "Vitin e deklaruar 2025",
    ],
    localAssets: [
      "/images/projects/gclass-carbon-wheel.jpg",
      "/images/projects/gclass-carbon-wheel.webp",
    ],
    rightsStatus: "requires-owner-confirmation",
    rightsNote:
      "Konfirmoni të drejtën për ripublikimin lokal të fotografisë së produktit dhe të markave që duken në fotografinë origjinale.",
  },
  {
    id: "instagram-reel-golf8-iq-light",
    title: "Volkswagen Golf 8 — I.Q.Light Matrix",
    kind: "official-instagram-reel",
    url: reelUrl("DbAcvlooKEw"),
    checkedOn: SOURCE_REVIEW_DATE,
    accessStatus: "verified",
    verifies: ["Produktin/përmirësimin e ndriçimit I.Q.Light Matrix për Volkswagen Golf 8"],
    localAssets: [
      "/images/projects/golf8-iq-light.jpg",
      "/images/projects/golf8-iq-light.webp",
    ],
    rightsStatus: "requires-owner-confirmation",
    rightsNote:
      "Konfirmoni të drejtën për ripublikimin lokal të fotografisë së produktit.",
    notes: ["Postimi i verifikuar nuk jep interval vitesh."],
  },
  {
    id: "instagram-reel-gt63s-diffuser",
    title: "Diffuser për Mercedes-Benz GT 63 S",
    kind: "official-instagram-reel",
    url: reelUrl("Da_UMNbIU5v"),
    checkedOn: SOURCE_REVIEW_DATE,
    accessStatus: "verified",
    verifies: ["Produktin diffuser për Mercedes-Benz GT 63 S"],
    localAssets: [
      "/images/projects/gt63s-diffuser.jpg",
      "/images/projects/gt63s-diffuser.webp",
      "/images/projects/gt63s-diffuser-landscape.webp",
      "/images/projects/gt63s-diffuser-landscape.avif",
    ],
    rightsStatus: "requires-owner-confirmation",
    rightsNote:
      "Konfirmoni të drejtën për ripublikimin lokal të fotografisë së produktit.",
    notes: ["Postimi i verifikuar nuk jep interval vitesh."],
  },
  {
    id: "instagram-reel-bmw-g11-g12",
    title: "BMW Seria 7 G11 → G12",
    kind: "official-instagram-reel",
    url: reelUrl("Da8qo3Mo6fR"),
    checkedOn: SOURCE_REVIEW_DATE,
    accessStatus: "verified",
    verifies: ["Projektin e transformimit vizual BMW Seria 7 nga G11 në G12"],
    localAssets: [
      "/images/projects/bmw-g11-g12.jpg",
      "/images/projects/bmw-g11-g12.webp",
    ],
    rightsStatus: "requires-owner-confirmation",
    rightsNote:
      "Konfirmoni të drejtën për ripublikimin lokal të pamjeve të reel-it.",
  },
  {
    id: "instagram-reel-sq7-diffuser-lip",
    title: "Audi SQ7 — diffuser dhe front lip, 2019–2023",
    kind: "official-instagram-reel",
    url: reelUrl("Da6RS_oIKiN"),
    checkedOn: SOURCE_REVIEW_DATE,
    accessStatus: "verified",
    verifies: [
      "Produktet diffuser dhe front lip për Audi SQ7",
      "Vitet e deklaruara 2019–2023",
    ],
    localAssets: [
      "/images/projects/sq7-diffuser-lip.jpg",
      "/images/projects/sq7-diffuser-lip.webp",
    ],
    rightsStatus: "requires-owner-confirmation",
    rightsNote:
      "Konfirmoni të drejtën për ripublikimin lokal të fotografisë së produktit.",
  },
  {
    id: "generated-og-workshop-background",
    title: "Sfond atmosferik i gjeneruar për kartën sociale",
    kind: "generated-visual",
    checkedOn: SOURCE_REVIEW_DATE,
    accessStatus: "created",
    verifies: [
      "Sfond vizual atmosferik, jo një projekt ose shërbim real i GAFURI",
      "Pamje pa tekst, logo, marka automjetesh ose pretendime produkti",
    ],
    localAssets: [
      "/images/generated/gafuri-og-background.png",
      "/images/generated/gafuri-og-background.webp",
    ],
    rightsStatus: "generated-for-project",
    rightsNote:
      "Sfondi u krijua posaçërisht për këtë projekt. /og.png e kombinon atë me logon e restauruar, e cila mbetet subjekt i konfirmimit të të drejtave nga pronari.",
    notes: [
      "Nuk paraqitet si punë reale e GAFURI dhe nuk përdoret në galerinë e projekteve.",
      "Skedari /og.png u kompozua lokalisht me asetet e sakta të markës; teksti ose logoja nuk u gjeneruan nga AI.",
    ],
  },
] as const satisfies readonly SourceRecord[];

export type SourceId = (typeof sourceManifest)[number]["id"];

export const sourceById = Object.fromEntries(
  sourceManifest.map((source) => [source.id, source]),
) as Record<SourceId, (typeof sourceManifest)[number]>;

export const ownerConfirmationItems = [
  {
    id: "media-rights",
    label: "Të drejtat e medias",
    note: "Konfirmoni se GAFURI Auto Dekor mund t’i ripublikojë në faqe logon, fotografitë dhe frame-t lokale të marra nga profili zyrtar.",
  },
  {
    id: "location-map-conflict",
    label: "Lokacionet dhe pin-i i hartës",
    note: "Konfirmoni nëse të dy lokacionet e profilit janë aktive dhe cili prej tyre përfaqësohet nga pin-i Apple Maps me tekstin Orfej Berisha 2–12, Peja.",
  },
  {
    id: "prices",
    label: "Çmimet",
    note: "Asnjë çmim nuk u verifikua. Çdo produkt duhet të shfaqë “Kontakto për çmim”.",
  },
  {
    id: "third-party-brands",
    label: "Referencat ndaj markave të automjeteve",
    note: "Emrat e modeleve dhe termat AMG/BRABUS përdoren vetëm për identifikim ose përshkrim stili; faqja nuk duhet të pretendojë autorizim, partneritet apo afiliacion.",
  },
] as const;
