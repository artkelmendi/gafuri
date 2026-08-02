const LOCAL_DEVELOPMENT_URL = "http://localhost:3000";

function normalizeBasePath(value: string | undefined): string {
  if (!value) return "";

  const normalized = `/${value.trim().replace(/^\/+|\/+$/g, "")}`;
  return normalized === "/" ? "" : normalized;
}

function resolveSiteUrl(value: string | undefined): string {
  if (!value) return LOCAL_DEVELOPMENT_URL;

  try {
    const url = new URL(value.trim());

    if (url.protocol !== "http:" && url.protocol !== "https:") {
      return LOCAL_DEVELOPMENT_URL;
    }

    return url.toString().replace(/\/$/, "");
  } catch {
    return LOCAL_DEVELOPMENT_URL;
  }
}

export const SITE_NAME = "GAFURI Auto Dekor";
export const SITE_TITLE =
  "GAFURI Auto Dekor | Konvertime automobilistike në Pejë";
export const SITE_DESCRIPTION =
  "Konvertime të eksterierit, stilim automobilistik dhe montim në Pejë. Shiko transformimet e GAFURI Auto Dekor dhe kontakto për projektin tënd.";

/**
 * Set NEXT_PUBLIC_SITE_URL to the final public origin before deployment.
 * A local URL is deliberately used as the only fallback so no production
 * domain is guessed or published accidentally.
 */
export const SITE_URL = resolveSiteUrl(process.env.NEXT_PUBLIC_SITE_URL);
export const SITE_BASE_PATH = normalizeBasePath(
  process.env.NEXT_PUBLIC_BASE_PATH,
);

/** Prefix a local browser path when the site is hosted below an origin root. */
export function sitePath(path = "/"): string {
  if (!path.startsWith("/") || !SITE_BASE_PATH) return path;
  if (path === SITE_BASE_PATH || path.startsWith(`${SITE_BASE_PATH}/`)) {
    return path;
  }

  return path === "/" ? `${SITE_BASE_PATH}/` : `${SITE_BASE_PATH}${path}`;
}

export function absoluteUrl(path = "/"): string {
  return new URL(path.replace(/^\/+/, ""), `${SITE_URL}/`).toString();
}
