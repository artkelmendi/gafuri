import type { MetadataRoute } from "next";

import { sitePath, SITE_DESCRIPTION, SITE_NAME } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_NAME,
    short_name: "GAFURI",
    description: SITE_DESCRIPTION,
    start_url: sitePath("/"),
    scope: sitePath("/"),
    display: "standalone",
    background_color: "#050505",
    theme_color: "#050505",
    lang: "sq",
    icons: [
      {
        src: sitePath("/brand/gafuri-crest.svg"),
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
    ],
  };
}
