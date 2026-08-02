import type { RightsStatus, SourceId } from "./sourceManifest";

export interface BusinessLocation {
  id: string;
  address: string;
  landmark: string;
  city: "Pejë";
  country: "Kosovë";
  hours: string;
  days: string;
  sourceIds: readonly SourceId[];
  requiresOwnerConfirmation: true;
  ownerConfirmationNote: string;
}

export interface VerifiedService {
  id: string;
  label: string;
  description: string;
  sourceIds: readonly SourceId[];
}

export const business = {
  name: "GAFURI Auto Dekor",
  brand: {
    wordmark: "GAFURI",
    descriptor: "AUTO DEKOR",
    sinceLabel: "since 1991",
    foundedYear: 1991,
    spellingNote:
      "Identiteti i dhënë shkruhet GAFURI. Mos e ndryshoni në Gafurri.",
    sourceIds: ["owner-logo", "telegrafi-autodekor-1991"] satisfies readonly SourceId[],
  },
  positioning: {
    eyebrow: "Transformim automobilistik",
    headline: "Jo vetëm pjesë. Transformim.",
    heroHeadline: "Ktheje në diçka tjetër.",
    heroDescription:
      "Konvertime, pjesë dhe detaje që ndryshojnë pamjen e veturës.",
    primaryCtaLabel: "Shiko transformimet",
    secondaryCtaLabel: "Na kontakto",
    closingHeadline: "Gati për transformim?",
  },
  contact: {
    phoneDisplay: "+383 49 390 008",
    phoneHref: "tel:+38349390008",
    instagramHandle: "@autodekorgafuri",
    instagramUrl: "https://www.instagram.com/autodekorgafuri/",
    verifiedChannels: ["phone", "instagram"] as const,
    sourceIds: ["instagram-profile"] satisfies readonly SourceId[],
    note: "WhatsApp nuk është verifikuar dhe nuk duhet të paraqitet si kanal kontakti.",
  },
  locations: [
    {
      id: "rruga-b-lajqi",
      address: "Rruga B. Lajqi",
      landmark: "afër Gorenjes",
      city: "Pejë",
      country: "Kosovë",
      hours: "08:00–18:00",
      days: "Hënë–Shtunë",
      sourceIds: ["instagram-profile", "owner-opening-hours"],
      requiresOwnerConfirmation: true,
      ownerConfirmationNote:
        "Konfirmoni nëse ky lokacion është ende aktiv.",
    },
    {
      id: "rruga-eliot-l-engel",
      address: "Rruga Eliot L. Engel",
      landmark: "Rrethi i Dulisë",
      city: "Pejë",
      country: "Kosovë",
      hours: "08:00–18:00",
      days: "Hënë–Shtunë",
      sourceIds: ["instagram-profile", "owner-opening-hours"],
      requiresOwnerConfirmation: true,
      ownerConfirmationNote:
        "Konfirmoni nëse ky lokacion është ende aktiv.",
    },
  ] satisfies readonly BusinessLocation[],
  mapPinConflict: {
    label: "Pin-i Apple Maps nga bio",
    addressText: "Orfej Berisha 2–12, Peja",
    coordinates: {
      latitude: 42.655247,
      longitude: 20.292391,
    },
    url: "https://maps.apple.com/?address=Orfej%20Berisha%202%E2%80%9312%2C%20Peja&ll=42.655247%2C20.292391&q=Orfej%20Berisha%202%E2%80%9312&t=m",
    sourceIds: ["apple-maps-bio-pin"] satisfies readonly SourceId[],
    requiresOwnerConfirmation: true,
    ownerConfirmationNote:
      "Teksti i pin-it nuk përputhet me dy adresat e profilit. Mos e përdorni si drejtim kryesor ose në structured data pa konfirmim nga pronari.",
  },
  services: [
    {
      id: "exterior-conversions",
      label: "Konvertime të eksterierit",
      description:
        "Transformime vizuale të dokumentuara për G-Class, Audi SQ8, Audi A7, Mercedes-Benz E-Class dhe BMW Seria 7.",
      sourceIds: [
        "instagram-reel-gclass-2014-2024",
        "instagram-reel-sq8-rsq8",
        "instagram-reel-a7-rs7",
        "instagram-reel-eclass-amg63",
        "instagram-reel-bmw-g11-g12",
      ],
    },
    {
      id: "body-kits",
      label: "Body kit dhe komponentë eksterieri",
      description:
        "Komplete dhe komponentë për ndryshimin e pamjes së jashtme të veturës.",
      sourceIds: [
        "instagram-reel-sq8-rsq8",
        "instagram-reel-eclass-amg63",
      ],
    },
    {
      id: "grilles",
      label: "Grila",
      description: "Grila të paraqitura për modele dhe vite të deklaruara në postimet zyrtare.",
      sourceIds: ["instagram-reel-rs4-grille"],
    },
    {
      id: "diffusers-front-lips",
      label: "Diffuser dhe front lip",
      description:
        "Komponentë të eksterierit të paraqitur për Mercedes-Benz GT 63 S dhe Audi SQ7.",
      sourceIds: [
        "instagram-reel-gt63s-diffuser",
        "instagram-reel-sq7-diffuser-lip",
      ],
    },
    {
      id: "carbon-steering-wheels",
      label: "Timona me elemente karboni",
      description:
        "Timon me elemente karboni i dokumentuar për Mercedes-Benz G-Class 2025.",
      sourceIds: ["instagram-reel-gclass-carbon-wheel"],
    },
    {
      id: "lighting",
      label: "Ndriçim",
      description:
        "Përmirësim I.Q.Light Matrix i dokumentuar për Volkswagen Golf 8.",
      sourceIds: ["instagram-reel-golf8-iq-light"],
    },
    {
      id: "installation",
      label: "Montim dhe transformim vizual",
      description:
        "Procesi i pjesëve dhe rezultati i montuar paraqiten në projektet zyrtare të konvertimit.",
      sourceIds: [
        "instagram-reel-eclass-amg63",
        "instagram-reel-sq8-rsq8",
        "instagram-reel-a7-rs7",
      ],
    },
  ] satisfies readonly VerifiedService[],
  customerJourney: [
    "Dërgo modelin e veturës",
    "Zgjidh transformimin",
    "Konfirmo pjesët dhe çmimin",
    "Montimi",
    "Dorëzimi final",
  ] as const,
  verificationGuardrails: {
    priceFallback: "Kontakto për çmim",
    noVerifiedWhatsApp: true,
    noVerifiedWeekdays: false,
    noVerifiedWarranties: true,
    noVerifiedStockClaims: true,
    noPerformanceClaims: true,
    noAuthorizedAmgAffiliationClaim: true,
    noAuthorizedBrabusAffiliationClaim: true,
    thirdPartyBrandNote:
      "Emrat e markave dhe modeleve përdoren vetëm për identifikimin e veturave ose përshkrimin e stilit vizual. Nuk pretendohet autorizim, partneritet apo afiliacion me prodhuesit.",
  },
  rightsStatus: "requires-owner-confirmation" as RightsStatus,
  rightsNote:
    "Para publikimit, pronari duhet të konfirmojë të drejtat për logon dhe fotografitë/frame-t lokale nga Instagrami; fotografitë editoriale Pexels trajtohen sipas licencës së dokumentuar.",
} as const;

export type BusinessData = typeof business;
