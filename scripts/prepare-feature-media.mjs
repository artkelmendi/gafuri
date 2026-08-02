import { mkdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const [heroSource, beforeSource, afterSource] = process.argv.slice(2);

if (!heroSource || !beforeSource || !afterSource) {
  throw new Error(
    "Usage: node scripts/prepare-feature-media.mjs <hero> <before-frame> <after-frame>",
  );
}

const root = process.cwd();
const heroDir = path.join(root, "public", "images", "hero");
const projectsDir = path.join(root, "public", "images", "projects");

await Promise.all([
  mkdir(heroDir, { recursive: true }),
  mkdir(projectsDir, { recursive: true }),
]);

const writePair = async (pipeline, basePath, avifQuality = 67, webpQuality = 84) => {
  await Promise.all([
    pipeline.clone().avif({ quality: avifQuality, effort: 7 }).toFile(`${basePath}.avif`),
    pipeline.clone().webp({ quality: webpQuality, effort: 6 }).toFile(`${basePath}.webp`),
  ]);
};

await writePair(
  sharp(heroSource)
    .rotate()
    .extract({ left: 0, top: 0, width: 5050, height: 3813 })
    .resize(1788, 1350, { fit: "fill", kernel: sharp.kernel.lanczos3 })
    .extend({ left: 612, background: "#050505" })
    .sharpen({ sigma: 0.7 }),
  path.join(heroDir, "gafuri-gclass-editorial-desktop"),
  70,
  86,
);

const mobileHeroScene = await sharp(heroSource)
  .rotate()
  .extract({ left: 350, top: 0, width: 4600, height: 3813 })
  .resize(941, 780, { fit: "fill", kernel: sharp.kernel.lanczos3 })
  .toBuffer();

const mobileHeroFade = Buffer.from(`
  <svg width="941" height="1672" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="fade" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#050505" stop-opacity="1"/>
        <stop offset="100%" stop-color="#050505" stop-opacity="0"/>
      </linearGradient>
    </defs>
    <rect x="0" y="480" width="941" height="380" fill="url(#fade)"/>
  </svg>
`);

await writePair(
  sharp({
    create: { width: 941, height: 1672, channels: 3, background: "#050505" },
  })
    .composite([
      { input: mobileHeroScene, left: 0, top: 520 },
      { input: mobileHeroFade, left: 0, top: 0 },
    ])
    .sharpen({ sigma: 0.7 }),
  path.join(heroDir, "gafuri-gclass-editorial-mobile"),
  70,
  86,
);

const prepareComparison = async (source, name) => {
  await writePair(
    sharp(source)
      .rotate()
      .extract({ left: 0, top: 545, width: 720, height: 405 })
      .resize(1440, 810, { fit: "fill", kernel: sharp.kernel.lanczos3 })
      .sharpen({ sigma: 0.65 }),
    path.join(projectsDir, `${name}-desktop`),
    70,
    86,
  );

  await writePair(
    sharp(source)
      .rotate()
      .extract({ left: 0, top: 330, width: 720, height: 923 })
      .resize(936, 1200, { fit: "fill", kernel: sharp.kernel.lanczos3 })
      .sharpen({ sigma: 0.55 }),
    path.join(projectsDir, `${name}-mobile`),
    70,
    86,
  );
};

await Promise.all([
  prepareComparison(beforeSource, "eclass-before"),
  prepareComparison(afterSource, "eclass-after"),
]);

console.log("[media] Hero and before/after derivatives created.");
