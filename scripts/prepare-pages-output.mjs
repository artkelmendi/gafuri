import { cp, mkdir, readFile, readdir, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const SITE_ORIGIN = "https://artkelmendi.github.io";
const BASE_PATH = "/gafuri";
const SITE_URL = `${SITE_ORIGIN}${BASE_PATH}`;
const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outputDir = path.join(projectRoot, "dist", "client");

const requiredExportFiles = ["index.html", "katalogu.html"];
const textExtensions = new Set([".css", ".html", ".js", ".json", ".rsc"]);

async function assertFile(relativePath) {
  const target = path.join(outputDir, relativePath);

  try {
    const details = await stat(target);
    if (!details.isFile()) {
      throw new Error("not a file");
    }
  } catch {
    throw new Error(
      `Missing required static-export file: dist/client/${relativePath}. ` +
        "Run the GitHub Pages static build before this script.",
    );
  }
}

function withBasePath(assetPath) {
  if (!assetPath.startsWith("/")) {
    return assetPath;
  }

  if (assetPath === BASE_PATH || assetPath.startsWith(`${BASE_PATH}/`)) {
    return assetPath;
  }

  return `${BASE_PATH}${assetPath}`;
}

function decodeOptimizerUrl(candidate) {
  const normalized = candidate.replaceAll("&amp;", "&");

  try {
    const optimizerUrl = new URL(normalized, SITE_ORIGIN);
    const source = optimizerUrl.searchParams.get("url");

    if (!source) {
      throw new Error("missing the url query parameter");
    }

    if (/^https?:\/\//i.test(source) || source.startsWith("data:")) {
      return source;
    }

    return withBasePath(source.startsWith("/") ? source : `/${source}`);
  } catch (error) {
    throw new Error(
      `Could not convert a Next image-optimizer URL (${candidate}): ${error.message}`,
    );
  }
}

function prepareText(source) {
  let prepared = source.replace(
    /(?:https:\/\/artkelmendi\.github\.io\/gafuri)?\/(?:gafuri\/)?_next\/image\?[^"'\\\s<>]+/g,
    decodeOptimizerUrl,
  );

  for (const segment of ["_next", "brand", "images"]) {
    const rootRelativeAsset = new RegExp(
      `(?<![A-Za-z0-9/%._-])\\/${segment}\\/`,
      "g",
    );
    prepared = prepared.replace(rootRelativeAsset, `${BASE_PATH}/${segment}/`);
  }

  prepared = prepared.replace(
    /(?<![A-Za-z0-9/%._-])\/manifest\.webmanifest/g,
    `${BASE_PATH}/manifest.webmanifest`,
  );

  return prepared;
}

async function walk(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    const absolutePath = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await walk(absolutePath)));
    } else if (entry.isFile()) {
      files.push(absolutePath);
    }
  }

  return files;
}

function hasRootRelativeAsset(html, segment) {
  return new RegExp(`(^|[\\s"'(=,:\\[])\\/${segment}\\/`, "m").test(html);
}

async function smokeTest() {
  const requiredPaths = [
    "index.html",
    "katalogu.html",
    path.join("katalogu", "index.html"),
    ".nojekyll",
    "robots.txt",
    "sitemap.xml",
    "manifest.webmanifest",
  ];

  for (const relativePath of requiredPaths) {
    await assertFile(relativePath);
  }

  const htmlFiles = (await walk(outputDir)).filter((file) => file.endsWith(".html"));
  if (htmlFiles.length === 0) {
    throw new Error("The prepared export contains no HTML files.");
  }

  let frameworkAssetCount = 0;
  const allowedFrameworkPrefixes = [
    `${BASE_PATH}/_next/static/`,
    `${SITE_URL}/_next/static/`,
  ];

  for (const file of htmlFiles) {
    const relativePath = path.relative(outputDir, file).replaceAll("\\", "/");
    const html = await readFile(file, "utf8");

    if (html.includes("/_next/image")) {
      throw new Error(`${relativePath} still contains a Next image-optimizer URL.`);
    }

    for (const segment of ["brand", "images"]) {
      if (hasRootRelativeAsset(html, segment)) {
        throw new Error(`${relativePath} still contains a root-relative /${segment}/ URL.`);
      }
    }

    if (html.includes('href="/manifest.webmanifest"')) {
      throw new Error(`${relativePath} still contains a root-relative manifest URL.`);
    }

    const frameworkUrls = html.match(
      /(?:https?:\/\/[^\s"'<>]+)?\/(?:gafuri\/)?_next\/static\/[^\s"'<>]+/g,
    ) ?? [];

    for (const frameworkUrl of frameworkUrls) {
      frameworkAssetCount += 1;
      if (!allowedFrameworkPrefixes.some((prefix) => frameworkUrl.startsWith(prefix))) {
        throw new Error(
          `${relativePath} contains a framework asset outside ${BASE_PATH}: ${frameworkUrl}`,
        );
      }
    }
  }

  if (frameworkAssetCount === 0) {
    throw new Error("No framework asset URLs were found in the prepared HTML.");
  }

  const manifest = JSON.parse(
    await readFile(path.join(outputDir, "manifest.webmanifest"), "utf8"),
  );
  if (manifest.start_url !== `${BASE_PATH}/` || manifest.scope !== `${BASE_PATH}/`) {
    throw new Error("manifest.webmanifest does not target the /gafuri/ project path.");
  }
}

for (const relativePath of requiredExportFiles) {
  await assertFile(relativePath);
}

await mkdir(path.join(outputDir, "katalogu"), { recursive: true });
await cp(path.join(outputDir, "katalogu.html"), path.join(outputDir, "katalogu", "index.html"), {
  force: true,
});

const files = await walk(outputDir);
let preparedFileCount = 0;

for (const file of files) {
  if (!textExtensions.has(path.extname(file).toLowerCase())) {
    continue;
  }

  const source = await readFile(file, "utf8");
  const prepared = prepareText(source);
  if (prepared !== source) {
    await writeFile(file, prepared, "utf8");
  }
  preparedFileCount += 1;
}

const robots = `User-agent: *
Allow: ${BASE_PATH}/

Sitemap: ${SITE_URL}/sitemap.xml
`;

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${SITE_URL}/</loc></url>
  <url><loc>${SITE_URL}/katalogu/</loc></url>
</urlset>
`;

const manifest = {
  name: "GAFURI Auto Dekor",
  short_name: "GAFURI",
  description: "Konvertime, stilim dhe montim profesional për automjete në Pejë, Kosovë.",
  start_url: `${BASE_PATH}/`,
  scope: `${BASE_PATH}/`,
  display: "standalone",
  background_color: "#050505",
  theme_color: "#050505",
  lang: "sq",
  icons: [
    {
      src: `${BASE_PATH}/brand/gafuri-crest.svg`,
      sizes: "any",
      type: "image/svg+xml",
      purpose: "any",
    },
  ],
};

await Promise.all([
  writeFile(path.join(outputDir, ".nojekyll"), "", "utf8"),
  writeFile(path.join(outputDir, "robots.txt"), robots, "utf8"),
  writeFile(path.join(outputDir, "sitemap.xml"), sitemap, "utf8"),
  writeFile(
    path.join(outputDir, "manifest.webmanifest"),
    `${JSON.stringify(manifest, null, 2)}\n`,
    "utf8",
  ),
]);

await smokeTest();

console.log(
  `GitHub Pages output prepared in dist/client (${preparedFileCount} text files checked).`,
);
