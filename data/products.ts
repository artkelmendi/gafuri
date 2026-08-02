import type { RightsStatus, SourceId } from "./sourceManifest";

export const UNVERIFIED_PRICE_LABEL = "Kontakto për çmim" as const;

export type ProductCategory =
  | "grila"
  | "timona"
  | "ndricim"
  | "diffuser"
  | "front-lip"
  | "konvertime";

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  categories: readonly ProductCategory[];
  categoryLabel: string;
  tags: readonly string[];
  vehicleBrand: string;
  vehicleModel: string;
  compatibleYears?: string;
  price?: number;
  currency: "EUR";
  priceLabelFallback: typeof UNVERIFIED_PRICE_LABEL;
  image: string;
  imagePosition?: string;
  imageFit?: "cover" | "contain";
  gallery: readonly string[];
  description: string;
  compatibilityNote: string;
  inquiryText: string;
  instagramUrl: string;
  sourceUrl: string;
  sourceIds: readonly SourceId[];
  featured: boolean;
  rightsStatus: RightsStatus;
  rightsNote: string;
  thirdPartyBrandNote: string;
}

const commonRightsNote =
  "Publikimi i fotografisë lokale kërkon konfirmim të të drejtave nga pronari.";

const thirdPartyBrandNote =
  "Marka dhe modeli përmenden vetëm për identifikim/pajtueshmëri; nuk pretendohet autorizim ose afiliacion me prodhuesin.";

export const products = [
  {
    id: "audi-rs4-grille-2020-2025",
    name: "Grilë për Audi RS4",
    category: "grila",
    categories: ["grila"],
    categoryLabel: "Grila",
    tags: ["Grilë", "Eksterier"],
    vehicleBrand: "Audi",
    vehicleModel: "RS4",
    compatibleYears: "2020–2025",
    price: undefined,
    currency: "EUR",
    priceLabelFallback: UNVERIFIED_PRICE_LABEL,
    image: "/images/projects/rs4-grille.webp",
    imagePosition: "50% 65%",
    gallery: ["/images/projects/rs4-grille.webp"],
    description:
      "Grilë e paraqitur nga GAFURI Auto Dekor për Audi RS4, për vitet 2020–2025 sipas postimit zyrtar.",
    compatibilityNote:
      "Modeli dhe intervali 2020–2025 janë deklaruar në postimin zyrtar; konfigurimi konkret duhet konfirmuar para porosisë.",
    inquiryText:
      "Përshëndetje GAFURI Auto Dekor, dua të pyes për grilën për Audi RS4 2020–2025.",
    instagramUrl:
      "https://www.instagram.com/autodekorgafuri/reel/DbG5PvQoX0k/",
    sourceUrl:
      "https://www.instagram.com/autodekorgafuri/reel/DbG5PvQoX0k/",
    sourceIds: ["instagram-reel-rs4-grille"],
    featured: true,
    rightsStatus: "requires-owner-confirmation",
    rightsNote: commonRightsNote,
    thirdPartyBrandNote,
  },
  {
    id: "gclass-carbon-steering-wheel-2025",
    name: "Timon me elemente karboni për G-Class",
    category: "timona",
    categories: ["timona"],
    categoryLabel: "Timona",
    tags: ["Timon", "Karbon", "Interier"],
    vehicleBrand: "Mercedes-Benz",
    vehicleModel: "G-Class",
    compatibleYears: "2025",
    price: undefined,
    currency: "EUR",
    priceLabelFallback: UNVERIFIED_PRICE_LABEL,
    image: "/images/projects/gclass-carbon-wheel.webp",
    imagePosition: "50% 62%",
    gallery: ["/images/projects/gclass-carbon-wheel.webp"],
    description:
      "Timon me elemente karboni i paraqitur për Mercedes-Benz G-Class 2025 në postimin zyrtar.",
    compatibilityNote:
      "Modeli dhe viti 2025 janë deklaruar në postimin zyrtar; konfigurimi konkret duhet konfirmuar para porosisë.",
    inquiryText:
      "Përshëndetje GAFURI Auto Dekor, dua të pyes për timonin me elemente karboni për G-Class 2025.",
    instagramUrl:
      "https://www.instagram.com/autodekorgafuri/reel/DbEcPifIoO1/",
    sourceUrl:
      "https://www.instagram.com/autodekorgafuri/reel/DbEcPifIoO1/",
    sourceIds: ["instagram-reel-gclass-carbon-wheel"],
    featured: true,
    rightsStatus: "requires-owner-confirmation",
    rightsNote: commonRightsNote,
    thirdPartyBrandNote,
  },
  {
    id: "golf-8-iq-light-matrix",
    name: "I.Q.Light Matrix për Golf 8",
    category: "ndricim",
    categories: ["ndricim"],
    categoryLabel: "Ndriçim",
    tags: ["Ndriçim", "I.Q.Light Matrix"],
    vehicleBrand: "Volkswagen",
    vehicleModel: "Golf 8",
    compatibleYears: undefined,
    price: undefined,
    currency: "EUR",
    priceLabelFallback: UNVERIFIED_PRICE_LABEL,
    image: "/images/projects/golf8-iq-light.webp",
    imagePosition: "50% 68%",
    gallery: ["/images/projects/golf8-iq-light.webp"],
    description:
      "Përmirësim ndriçimi I.Q.Light Matrix i paraqitur për Volkswagen Golf 8 në postimin zyrtar.",
    compatibilityNote:
      "Postimi deklaron Golf 8, por nuk jep interval vitesh; pajtueshmëria duhet konfirmuar para porosisë.",
    inquiryText:
      "Përshëndetje GAFURI Auto Dekor, dua të pyes për I.Q.Light Matrix për Golf 8.",
    instagramUrl:
      "https://www.instagram.com/autodekorgafuri/reel/DbAcvlooKEw/",
    sourceUrl:
      "https://www.instagram.com/autodekorgafuri/reel/DbAcvlooKEw/",
    sourceIds: ["instagram-reel-golf8-iq-light"],
    featured: true,
    rightsStatus: "requires-owner-confirmation",
    rightsNote: commonRightsNote,
    thirdPartyBrandNote,
  },
  {
    id: "mercedes-gt63s-diffuser",
    name: "Diffuser për GT 63 S",
    category: "diffuser",
    categories: ["diffuser"],
    categoryLabel: "Diffuser",
    tags: ["Diffuser", "Eksterier"],
    vehicleBrand: "Mercedes-Benz",
    vehicleModel: "GT 63 S",
    compatibleYears: undefined,
    price: undefined,
    currency: "EUR",
    priceLabelFallback: UNVERIFIED_PRICE_LABEL,
    image: "/images/projects/gt63s-diffuser-landscape.webp",
    imagePosition: "50% 50%",
    imageFit: "contain",
    gallery: ["/images/projects/gt63s-diffuser-landscape.webp"],
    description:
      "Diffuser i paraqitur për Mercedes-Benz GT 63 S në postimin zyrtar të GAFURI Auto Dekor.",
    compatibilityNote:
      "Postimi deklaron modelin GT 63 S, por nuk jep interval vitesh; pajtueshmëria duhet konfirmuar para porosisë.",
    inquiryText:
      "Përshëndetje GAFURI Auto Dekor, dua të pyes për diffuser-in për GT 63 S.",
    instagramUrl:
      "https://www.instagram.com/autodekorgafuri/reel/Da_UMNbIU5v/",
    sourceUrl:
      "https://www.instagram.com/autodekorgafuri/reel/Da_UMNbIU5v/",
    sourceIds: ["instagram-reel-gt63s-diffuser"],
    featured: false,
    rightsStatus: "requires-owner-confirmation",
    rightsNote: commonRightsNote,
    thirdPartyBrandNote,
  },
  {
    id: "audi-sq7-diffuser-front-lip-2019-2023",
    name: "Diffuser dhe front lip për Audi SQ7",
    category: "diffuser",
    categories: ["diffuser", "front-lip"],
    categoryLabel: "Diffuser",
    tags: ["Diffuser", "Front lip", "Eksterier"],
    vehicleBrand: "Audi",
    vehicleModel: "SQ7",
    compatibleYears: "2019–2023",
    price: undefined,
    currency: "EUR",
    priceLabelFallback: UNVERIFIED_PRICE_LABEL,
    image: "/images/projects/sq7-diffuser-lip.webp",
    imagePosition: "50% 67%",
    gallery: ["/images/projects/sq7-diffuser-lip.webp"],
    description:
      "Diffuser dhe front lip të paraqitur për Audi SQ7, për vitet 2019–2023 sipas postimit zyrtar.",
    compatibilityNote:
      "Modeli dhe intervali 2019–2023 janë deklaruar në postimin zyrtar; konfigurimi konkret duhet konfirmuar para porosisë.",
    inquiryText:
      "Përshëndetje GAFURI Auto Dekor, dua të pyes për diffuser-in dhe front lip-in për Audi SQ7 2019–2023.",
    instagramUrl:
      "https://www.instagram.com/autodekorgafuri/reel/Da6RS_oIKiN/",
    sourceUrl:
      "https://www.instagram.com/autodekorgafuri/reel/Da6RS_oIKiN/",
    sourceIds: ["instagram-reel-sq7-diffuser-lip"],
    featured: true,
    rightsStatus: "requires-owner-confirmation",
    rightsNote: commonRightsNote,
    thirdPartyBrandNote,
  },
  {
    id: "audi-sq8-rsq8-body-kit",
    name: "Body kit për Audi SQ8 → stil RSQ8",
    category: "konvertime",
    categories: ["konvertime"],
    categoryLabel: "Konvertime",
    tags: ["Body kit", "Konvertim", "Eksterier"],
    vehicleBrand: "Audi",
    vehicleModel: "SQ8",
    compatibleYears: undefined,
    price: undefined,
    currency: "EUR",
    priceLabelFallback: UNVERIFIED_PRICE_LABEL,
    image: "/images/projects/sq8-rsq8.webp",
    imagePosition: "50% 64%",
    gallery: ["/images/projects/sq8-rsq8.webp"],
    description:
      "Body kit i dokumentuar nga GAFURI për transformimin vizual të një Audi SQ8 në stil RSQ8.",
    compatibilityNote:
      "Postimi nuk jep interval pajtueshmërie; konfigurimi konkret dhe përmbajtja e paketës duhet konfirmuar direkt.",
    inquiryText:
      "Përshëndetje GAFURI Auto Dekor, dua të pyes për body kit-in për transformim Audi SQ8 në stil RSQ8.",
    instagramUrl:
      "https://www.instagram.com/autodekorgafuri/reel/DZujXahI3QJ/",
    sourceUrl:
      "https://www.instagram.com/autodekorgafuri/reel/DZujXahI3QJ/",
    sourceIds: ["instagram-reel-sq8-rsq8"],
    featured: true,
    rightsStatus: "requires-owner-confirmation",
    rightsNote: commonRightsNote,
    thirdPartyBrandNote,
  },
  {
    id: "gclass-2014-2024-visual-conversion",
    name: "Rimodelim G-Class 2014 → pamje 2024",
    category: "konvertime",
    categories: ["konvertime"],
    categoryLabel: "Konvertime",
    tags: ["Rimodelim", "Body styling", "Eksterier"],
    vehicleBrand: "Mercedes-Benz",
    vehicleModel: "G-Class",
    compatibleYears: undefined,
    price: undefined,
    currency: "EUR",
    priceLabelFallback: UNVERIFIED_PRICE_LABEL,
    image: "/images/projects/gclass-final-front.webp",
    imagePosition: "50% 62%",
    gallery: ["/images/projects/gclass-final-front.webp"],
    description:
      "Rimodelim i plotë vizual i dokumentuar nga GAFURI, nga pamja 2014 në pamjen 2024.",
    compatibilityNote:
      "2014 dhe 2024 janë vitet e pamjes fillestare dhe objektivit të publikuar, jo interval pajtueshmërie për produkt.",
    inquiryText:
      "Përshëndetje GAFURI Auto Dekor, dua të pyes për rimodelimin vizual G-Class 2014 në pamje 2024.",
    instagramUrl:
      "https://www.instagram.com/autodekorgafuri/reel/DRhvRpECPxJ/",
    sourceUrl:
      "https://www.instagram.com/autodekorgafuri/reel/DRhvRpECPxJ/",
    sourceIds: ["instagram-reel-gclass-2014-2024"],
    featured: true,
    rightsStatus: "requires-owner-confirmation",
    rightsNote: commonRightsNote,
    thirdPartyBrandNote,
  },
  {
    id: "eclass-2016-amg63-2022-visual-conversion",
    name: "Konvertim E-Class 2016 → pamje AMG 63 2022",
    category: "konvertime",
    categories: ["konvertime"],
    categoryLabel: "Konvertime",
    tags: ["Konvertim", "Body styling", "Eksterier"],
    vehicleBrand: "Mercedes-Benz",
    vehicleModel: "E-Class",
    compatibleYears: undefined,
    price: undefined,
    currency: "EUR",
    priceLabelFallback: UNVERIFIED_PRICE_LABEL,
    image: "/images/projects/eclass-amg63.webp",
    imagePosition: "50% 64%",
    gallery: ["/images/projects/eclass-amg63.webp"],
    description:
      "Konvertim vizual i dokumentuar nga GAFURI për E-Class 2016 në pamje AMG 63 të vitit 2022.",
    compatibilityNote:
      "Vitet përshkruajnë projektin e publikuar, jo një interval universal pajtueshmërie; konfigurimi konkret duhet verifikuar.",
    inquiryText:
      "Përshëndetje GAFURI Auto Dekor, dua të pyes për konvertimin vizual E-Class 2016 në pamje AMG 63 2022.",
    instagramUrl:
      "https://www.instagram.com/autodekorgafuri/reel/DbOuPByoz2X/",
    sourceUrl:
      "https://www.instagram.com/autodekorgafuri/reel/DbOuPByoz2X/",
    sourceIds: ["instagram-reel-eclass-amg63"],
    featured: true,
    rightsStatus: "requires-owner-confirmation",
    rightsNote: commonRightsNote,
    thirdPartyBrandNote,
  },
  {
    id: "audi-a7-rs7-visual-conversion",
    name: "Konvertim Audi A7 → pamje RS7",
    category: "konvertime",
    categories: ["konvertime"],
    categoryLabel: "Konvertime",
    tags: ["Konvertim", "Body styling", "Eksterier"],
    vehicleBrand: "Audi",
    vehicleModel: "A7",
    compatibleYears: undefined,
    price: undefined,
    currency: "EUR",
    priceLabelFallback: UNVERIFIED_PRICE_LABEL,
    image: "/images/projects/a7-rs7-hq.webp",
    imagePosition: "50% 52%",
    gallery: ["/images/projects/a7-rs7-hq.webp"],
    description:
      "Transformim vizual i dokumentuar nga GAFURI për Audi A7 në pamje RS7.",
    compatibilityNote:
      "Postimi nuk jep interval vitesh ose listë universale komponentësh; projekti konkret duhet konfirmuar direkt.",
    inquiryText:
      "Përshëndetje GAFURI Auto Dekor, dua të pyes për konvertimin vizual Audi A7 në pamje RS7.",
    instagramUrl:
      "https://www.instagram.com/autodekorgafuri/reel/DZSgje9IHmQ/",
    sourceUrl:
      "https://www.instagram.com/autodekorgafuri/reel/DZSgje9IHmQ/",
    sourceIds: ["instagram-reel-a7-rs7"],
    featured: false,
    rightsStatus: "requires-owner-confirmation",
    rightsNote: commonRightsNote,
    thirdPartyBrandNote,
  },
  {
    id: "bmw-g11-g12-visual-conversion",
    name: "Transformim BMW Seria 7 G11 → G12",
    category: "konvertime",
    categories: ["konvertime"],
    categoryLabel: "Konvertime",
    tags: ["Transformim", "Body styling", "Eksterier"],
    vehicleBrand: "BMW",
    vehicleModel: "Seria 7 G11",
    compatibleYears: undefined,
    price: undefined,
    currency: "EUR",
    priceLabelFallback: UNVERIFIED_PRICE_LABEL,
    image: "/images/projects/bmw-g11-g12.webp",
    imagePosition: "50% 62%",
    gallery: ["/images/projects/bmw-g11-g12.webp"],
    description:
      "Transformim vizual i dokumentuar nga GAFURI për BMW Seria 7 nga konfigurimi G11 në pamje G12.",
    compatibilityNote:
      "Postimi nuk jep vite kalendarike ose interval universal pajtueshmërie; konfigurimi duhet verifikuar direkt.",
    inquiryText:
      "Përshëndetje GAFURI Auto Dekor, dua të pyes për transformimin BMW Seria 7 G11 në pamje G12.",
    instagramUrl:
      "https://www.instagram.com/autodekorgafuri/reel/Da8qo3Mo6fR/",
    sourceUrl:
      "https://www.instagram.com/autodekorgafuri/reel/Da8qo3Mo6fR/",
    sourceIds: ["instagram-reel-bmw-g11-g12"],
    featured: false,
    rightsStatus: "requires-owner-confirmation",
    rightsNote: commonRightsNote,
    thirdPartyBrandNote,
  },
] as const satisfies readonly Product[];

export const productCategories = [
  { id: "all", label: "Të gjitha" },
  { id: "grila", label: "Grila" },
  { id: "timona", label: "Timona" },
  { id: "ndricim", label: "Ndriçim" },
  { id: "diffuser", label: "Diffuser" },
  { id: "front-lip", label: "Front lip" },
  { id: "konvertime", label: "Konvertime" },
] as const;

export type ProductData = (typeof products)[number];
