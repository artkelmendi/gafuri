import type { RightsStatus, SourceId } from "./sourceManifest";

export type TransformationCategory =
  | "konvertim-eksterieri"
  | "body-kit"
  | "rimodelim-vizual";

export interface TransformationStage {
  id: string;
  label: string;
  description: string;
  image: string;
  imageAlt: string;
}

export interface TransformationProject {
  id: string;
  title: string;
  category: TransformationCategory;
  categoryLabel: string;
  vehicleBrand: string;
  vehicleModel: string;
  vehicleYear?: string;
  startingPoint: string;
  result: string;
  conversionType: string;
  components: readonly string[];
  description: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
  gallery: readonly string[];
  storyStages?: readonly TransformationStage[];
  comparison?: {
    beforeImage: string;
    afterImage: string;
    sameCameraAngleVerified: boolean;
    note: string;
  };
  instagramUrl: string;
  sourceUrl: string;
  sourceIds: readonly SourceId[];
  featured: boolean;
  rightsStatus: RightsStatus;
  rightsNote: string;
  thirdPartyBrandNote: string;
}

const commonRightsNote =
  "Publikimi i fotografisë ose frame-it lokal kërkon konfirmim të të drejtave nga pronari.";

const thirdPartyBrandNote =
  "Markat dhe emërtimet e modeleve përdoren vetëm për identifikimin e veturës ose përshkrimin e stilit vizual. Nuk pretendohet autorizim, partneritet apo afiliacion.";

export const projects = [
  {
    id: "gclass-2014-2024-brabus-style",
    title: "G-Class 2014 → 2024",
    category: "rimodelim-vizual",
    categoryLabel: "Rimodelim vizual",
    vehicleBrand: "Mercedes-Benz",
    vehicleModel: "G-Class",
    startingPoint: "Pamje 2014",
    result: "Pamje 2024 në stil BRABUS",
    conversionType: "Rimodelim i plotë vizual",
    components: [],
    description:
      "Rimodelim i plotë i G-Class nga pamja e vitit 2014 në pamjen e vitit 2024, i përshkruar në postimin zyrtar si stil BRABUS.",
    image: "/images/projects/gclass-final-front.webp",
    imageAlt:
      "Mercedes-Benz G-Class e zezë, e fotografuar nga përpara pas rimodelimit vizual 2014 në 2024 nga GAFURI Auto Dekor",
    imagePosition: "50% 62%",
    gallery: ["/images/projects/gclass-final-front.webp"],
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
    id: "audi-sq8-rsq8-body-kit",
    title: "Audi SQ8 → RSQ8",
    category: "body-kit",
    categoryLabel: "Body kit",
    vehicleBrand: "Audi",
    vehicleModel: "SQ8",
    startingPoint: "Audi SQ8",
    result: "Pamje në stil RSQ8",
    conversionType: "Transformim eksterieri me body kit",
    components: ["Body kit"],
    description:
      "Transformim i eksterierit të Audi SQ8 në pamje RSQ8 me body kit, i dokumentuar në reel-in zyrtar.",
    image: "/images/projects/sq8-rsq8.webp",
    imageAlt:
      "Audi SQ8 e bardhë pas transformimit të eksterierit në ambientin e GAFURI Auto Dekor",
    imagePosition: "50% 62%",
    gallery: ["/images/projects/sq8-rsq8.webp"],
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
    id: "audi-a7-rs7-style",
    title: "Audi A7 → RS7",
    category: "konvertim-eksterieri",
    categoryLabel: "Konvertim eksterieri",
    vehicleBrand: "Audi",
    vehicleModel: "A7",
    startingPoint: "Audi A7",
    result: "Pamje në stil RS7",
    conversionType: "Transformim vizual i eksterierit",
    components: [],
    description:
      "Transformim vizual i eksterierit të Audi A7 në pamje RS7, i dokumentuar në reel-in zyrtar.",
    image: "/images/projects/a7-rs7-hq.webp",
    imageAlt:
      "Audi A7 e kuqe në ambientin e GAFURI Auto Dekor gjatë projektit të transformimit në stil RS7",
    imagePosition: "50% 52%",
    gallery: ["/images/projects/a7-rs7-hq.webp"],
    instagramUrl:
      "https://www.instagram.com/autodekorgafuri/reel/DZSgje9IHmQ/",
    sourceUrl:
      "https://www.instagram.com/autodekorgafuri/reel/DZSgje9IHmQ/",
    sourceIds: ["instagram-reel-a7-rs7"],
    featured: true,
    rightsStatus: "requires-owner-confirmation",
    rightsNote: commonRightsNote,
    thirdPartyBrandNote,
  },
  {
    id: "mercedes-eclass-2016-amg63-2022-style",
    title: "E-Class 2016 → AMG 63 2022",
    category: "konvertim-eksterieri",
    categoryLabel: "Konvertim eksterieri",
    vehicleBrand: "Mercedes-Benz",
    vehicleModel: "E-Class",
    vehicleYear: "2016",
    startingPoint: "E-Class 2016",
    result: "Pamje AMG 63 e vitit 2022",
    conversionType: "Transformim vizual para dhe prapa",
    components: ["Komponentë të përparmë", "Komponentë të pasmë"],
    description:
      "Transformim vizual i Mercedes-Benz E-Class 2016 në pamje AMG 63 të vitit 2022, me faza të dokumentuara nga pjesët deri te rezultati.",
    image: "/images/projects/eclass-after-mobile.webp",
    imageAlt:
      "Mercedes-Benz E-Class i fotografuar nga përpara pas transformimit vizual në GAFURI Auto Dekor",
    imagePosition: "50% 50%",
    gallery: [
      "/images/projects/eclass-amg63.webp",
      "/images/projects/eclass-stage-05.webp",
      "/images/projects/eclass-stage-12.webp",
      "/images/projects/eclass-stage-19.webp",
    ],
    storyStages: [
      {
        id: "original-vehicle",
        label: "Baza",
        description: "E-Class 2016 para transformimit vizual.",
        image: "/images/projects/eclass-amg63.webp",
        imageAlt:
          "E-Class 2016 para transformimit, me komponentët e rinj të vendosur përpara",
      },
      {
        id: "selected-components",
        label: "Komponentët",
        description:
          "Komponentët e eksterierit të paraqitur pranë veturës para montimit.",
        image: "/images/projects/eclass-stage-19.webp",
        imageAlt:
          "Komponentët e eksterierit të paraqitur përpara Mercedes-Benz E-Class",
      },
      {
        id: "front-result",
        label: "Pamja e përparme",
        description: "Rezultati i pjesës së përparme në stil AMG 63.",
        image: "/images/projects/eclass-stage-05.webp",
        imageAlt:
          "Pamja e përparme e Mercedes-Benz E-Class pas transformimit vizual",
      },
      {
        id: "rear-result",
        label: "Pamja e pasme",
        description: "Rezultati i pjesës së pasme pas transformimit.",
        image: "/images/projects/eclass-stage-12.webp",
        imageAlt:
          "Pamja e pasme e Mercedes-Benz E-Class pas transformimit vizual",
      },
    ],
    comparison: {
      beforeImage: "/images/projects/eclass-amg63.webp",
      afterImage: "/images/projects/eclass-stage-05.webp",
      sameCameraAngleVerified: false,
      note: "Frame-t e ruajtura nuk janë verifikuar si kënd identik; mos i përdorni në një slider që pretendon krahasim 1:1.",
    },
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
    id: "bmw-7-g11-g12",
    title: "BMW Seria 7 G11 → G12",
    category: "rimodelim-vizual",
    categoryLabel: "Rimodelim vizual",
    vehicleBrand: "BMW",
    vehicleModel: "Seria 7",
    startingPoint: "G11",
    result: "Pamje G12",
    conversionType: "Transformim vizual",
    components: [],
    description:
      "Transformim vizual i BMW Seria 7 nga G11 në pamje G12, i dokumentuar në reel-in zyrtar.",
    image: "/images/projects/bmw-g11-g12.webp",
    imageAlt:
      "BMW Seria 7 në ambientin e GAFURI Auto Dekor gjatë projektit G11 në G12",
    imagePosition: "50% 59%",
    gallery: ["/images/projects/bmw-g11-g12.webp"],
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
] as const satisfies readonly TransformationProject[];

export type ProjectData = (typeof projects)[number];
