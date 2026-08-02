import { readdir, readFile, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import { brotliCompress, constants, gzip } from "node:zlib";
import { promisify } from "node:util";

const brotli = promisify(brotliCompress);
const gzipAsync = promisify(gzip);
const clientDir = path.resolve("dist/client");
const compressible = new Set([".css", ".html", ".js", ".json", ".manifest", ".rsc", ".svg", ".txt", ".xml"]);

async function* files(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const filePath = path.join(directory, entry.name);
    if (entry.isDirectory()) yield* files(filePath);
    else if (entry.isFile()) yield filePath;
  }
}

let compressed = 0;
for await (const filePath of files(clientDir)) {
  if (!compressible.has(path.extname(filePath)) || (await stat(filePath)).size < 1024) continue;
  const input = await readFile(filePath);
  const [br, gz] = await Promise.all([
    brotli(input, { params: { [constants.BROTLI_PARAM_QUALITY]: 9 } }),
    gzipAsync(input, { level: 9 }),
  ]);
  await Promise.all([writeFile(`${filePath}.br`, br), writeFile(`${filePath}.gz`, gz)]);
  compressed += 1;
}

console.log(`[assets] Created Brotli and gzip variants for ${compressed} production files.`);
