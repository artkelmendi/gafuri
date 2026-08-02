import assert from "node:assert/strict";
import { access } from "node:fs/promises";
import test from "node:test";

const projectRoot = new URL("../", import.meta.url);
const workerCandidates = [
  new URL("dist/server/index.js", projectRoot),
  new URL("dist/worker/index.js", projectRoot),
  new URL("dist/index.js", projectRoot),
];

async function builtWorkerUrl() {
  for (const candidate of workerCandidates) {
    try {
      await access(candidate);
      candidate.searchParams.set("test", `${process.pid}-${Date.now()}`);
      return candidate;
    } catch {
      // Try the next Vinext output layout.
    }
  }

  assert.fail(
    "Nuk u gjet worker-i i ndërtuar i Vinext. Ekzekuto `npm run build` para `npm run test`.",
  );
}

let renderedPagePromise;
let renderedCatalogPromise;

async function renderedPage() {
  renderedPagePromise ??= (async () => {
    const workerUrl = await builtWorkerUrl();
    const workerModule = await import(workerUrl.href);
    const worker = workerModule.default ?? workerModule;

    assert.equal(
      typeof worker.fetch,
      "function",
      "Dalja e Vinext duhet të eksportojë një worker me metodën fetch().",
    );

    const response = await worker.fetch(
      new Request("http://localhost/", {
        headers: { accept: "text/html" },
      }),
      {
        ASSETS: {
          fetch: async () => new Response("Not found", { status: 404 }),
        },
      },
      {
        waitUntil() {},
        passThroughOnException() {},
      },
    );

    assert.equal(response.status, 200);
    assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

    return response.text();
  })();

  return renderedPagePromise;
}

async function renderedCatalogPage() {
  renderedCatalogPromise ??= (async () => {
    const workerUrl = await builtWorkerUrl();
    const workerModule = await import(workerUrl.href);
    const worker = workerModule.default ?? workerModule;

    const response = await worker.fetch(
      new Request("http://localhost/katalogu", {
        headers: { accept: "text/html" },
      }),
      {
        ASSETS: {
          fetch: async () => new Response("Not found", { status: 404 }),
        },
      },
      {
        waitUntil() {},
        passThroughOnException() {},
      },
    );

    assert.equal(response.status, 200);
    assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

    return response.text();
  })();

  return renderedCatalogPromise;
}

function decodeHtml(value) {
  const namedEntities = {
    amp: "&",
    apos: "'",
    gt: ">",
    hellip: "…",
    ldquo: "“",
    lt: "<",
    nbsp: " ",
    ndash: "–",
    quot: '"',
    rdquo: "”",
  };

  return value
    .replace(/&#(\d+);/g, (_, number) => String.fromCodePoint(Number(number)))
    .replace(/&#x([\da-f]+);/gi, (_, number) =>
      String.fromCodePoint(Number.parseInt(number, 16)),
    )
    .replace(/&([a-z]+);/gi, (entity, name) => namedEntities[name] ?? entity);
}

function visibleText(html) {
  return decodeHtml(
    html
      .replace(/<(script|style|template|noscript)\b[^>]*>[\s\S]*?<\/\1>/gi, " ")
      .replace(/<svg\b[^>]*>[\s\S]*?<\/svg>/gi, " ")
      .replace(/<!--[^]*?-->/g, " ")
      .replace(/<[^>]+>/g, " "),
  )
    .replace(/\s+/g, " ")
    .trim();
}

function tags(html, tagName) {
  return html.match(new RegExp(`<${tagName}\\b[^>]*>`, "gi")) ?? [];
}

function attribute(tag, name) {
  const quoted = tag.match(
    new RegExp(`\\b${name}\\s*=\\s*(["'])([\\s\\S]*?)\\1`, "i"),
  );
  if (quoted) return decodeHtml(quoted[2]);

  const unquoted = tag.match(new RegExp(`\\b${name}\\s*=\\s*([^\\s>]+)`, "i"));
  return unquoted ? decodeHtml(unquoted[1]) : undefined;
}

function tagWithAttribute(html, tagName, name, expectedValue) {
  return tags(html, tagName).find(
    (tag) => attribute(tag, name)?.toLowerCase() === expectedValue.toLowerCase(),
  );
}

function elementsWithId(html, id) {
  return html.match(
    new RegExp(
      `<([a-z][\\w:-]*)\\b(?=[^>]*\\bid\\s*=\\s*(["'])${id}\\2)[^>]*>`,
      "gi",
    ),
  );
}

function jsonLdNodes(html) {
  const nodes = [];
  const scripts = /<script\b([^>]*)>([\s\S]*?)<\/script>/gi;
  let match;

  while ((match = scripts.exec(html))) {
    const openingTag = `<script${match[1]}>`;
    if (attribute(openingTag, "type")?.toLowerCase() !== "application/ld+json") {
      continue;
    }

    let parsed;
    try {
      parsed = JSON.parse(decodeHtml(match[2]).trim());
    } catch (error) {
      assert.fail(`JSON-LD nuk është JSON valid: ${error.message}`);
    }

    const values = Array.isArray(parsed) ? parsed : [parsed];
    for (const value of values) {
      if (value && Array.isArray(value["@graph"])) nodes.push(...value["@graph"]);
      else nodes.push(value);
    }
  }

  return nodes.filter((node) => node && typeof node === "object");
}

function schemaTypes(node) {
  const value = node["@type"];
  return (Array.isArray(value) ? value : [value]).filter(Boolean);
}

test("server-renders the Albanian GAFURI document and SEO metadata", async () => {
  const html = await renderedPage();
  const htmlTag = tags(html, "html")[0] ?? "";
  assert.equal(attribute(htmlTag, "lang"), "sq");

  const titleMatch = html.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i);
  assert.ok(titleMatch, "Faqja duhet të ketë një <title>.");
  const title = decodeHtml(titleMatch[1]).replace(/\s+/g, " ").trim();
  assert.match(title, /GAFURI/i);
  assert.match(title, /Auto Dekor/i);
  assert.doesNotMatch(title, /Starter Project|taking shape/i);

  const descriptionTag = tagWithAttribute(html, "meta", "name", "description");
  assert.ok(descriptionTag, "Faqja duhet të ketë meta description.");
  const description = attribute(descriptionTag, "content") ?? "";
  assert.match(description, /GAFURI/i);
  assert.match(description, /Pejë|Kosovë/i);
  assert.doesNotMatch(description, /clean starting point|taking shape/i);
});

test("renders semantic landmarks and every core commercial section", async () => {
  const html = await renderedPage();

  for (const landmark of ["header", "nav", "main", "footer"]) {
    assert.match(html, new RegExp(`<${landmark}\\b`, "i"), `Mungon <${landmark}>.`);
  }

  for (const id of [
    "fillimi",
    "deklarata",
    "transformimi",
    "sherbimet",
    "produktet",
    "projektet",
    "kontakti",
  ]) {
    assert.ok(elementsWithId(html, id), `Mungon seksioni #${id}.`);
  }

  const text = visibleText(html);
  assert.match(text, /Ktheje në diçka tjetër\./i);
  assert.match(text, /Jo vetëm pjesë\. Transformim\./i);
  assert.match(text, /Forma ndryshon\. Karakteri mbetet\./i);
  assert.match(text, /Gati për transformim\?/i);
});

test("publishes only safe, verified AutomotiveBusiness structured data", async () => {
  const html = await renderedPage();
  const nodes = jsonLdNodes(html);
  const business = nodes.find((node) =>
    schemaTypes(node).some((type) =>
      ["AutomotiveBusiness", "AutoRepair", "LocalBusiness"].includes(type),
    ),
  );

  assert.ok(business, "Mungon structured data për biznesin automobilistik.");
  assert.equal(business.name, "GAFURI Auto Dekor");

  const serialized = JSON.stringify(business);
  assert.match(serialized, /\+383\s*49\s*390\s*008|\+38349390008/);
  assert.match(serialized, /Pejë/);
  assert.match(serialized, /Kosovë|XK/);
  assert.match(serialized, /instagram\.com\/autodekorgafuri/i);
  assert.match(serialized, /Mo-Sa 08:00-18:00/);

  // Adresa kanonike, viti ligjor i themelimit dhe çmimet nuk janë verifikuar
  // mjaftueshëm për t'u deklaruar si të dhëna të strukturuara. Orari është
  // dhënë drejtpërdrejt nga pronari dhe lejohet.
  assert.doesNotMatch(
    serialized,
    /streetAddress|Orfej Berisha|foundingDate|priceRange|aggregateRating|review|warranty/i,
  );
});

test("keeps the catalogue enquiry-only and exposes the verified CTAs", async () => {
  const html = await renderedPage();
  const text = visibleText(html);

  assert.match(text, /Shiko transformimet/i);
  assert.match(text, /Na kontakto/i);
  assert.match(text, /Kontakto për çmim/i);
  assert.match(text, /Pyet për këtë produkt/i);
  assert.match(text, /Hap katalogun/i);
  assert.doesNotMatch(text, /Punishtja\.\s*Projektet\.\s*Detajet\./i);
  assert.doesNotMatch(text, /Burim i veçantë|Adresat dhe intervalet e orarit/i);

  assert.match(html, /href=["']tel:\+38349390008["']/i);
  assert.doesNotMatch(
    text,
    /\b(?:add to cart|shto në shportë|shportë|checkout|quantity|customer account|llogari(?:a)? e klientit|fake stock|reviews?|vlerësime|WhatsApp)\b/iu,
  );
  assert.doesNotMatch(html, /href=["'][^"']*\/(?:cart|checkout|account)(?:[/?#"'])/i);
  assert.doesNotMatch(html, /(?:wa\.me|api\.whatsapp\.com|whatsapp:)/i);
});

test("links the gallery and case studies back to official Instagram sources", async () => {
  const html = await renderedPage();
  const anchors = tags(html, "a");
  const hrefs = anchors.map((tag) => attribute(tag, "href")).filter(Boolean);

  assert.ok(
    hrefs.some((href) =>
      /^https:\/\/(?:www\.)?instagram\.com\/autodekorgafuri\/?(?:[?#].*)?$/i.test(
        href,
      ),
    ),
    "Mungon lidhja me profilin zyrtar @autodekorgafuri.",
  );

  const officialReels = new Set(
    hrefs.filter((href) =>
      /^https:\/\/(?:www\.)?instagram\.com\/autodekorgafuri\/reel\/[\w-]+\/?$/i.test(
        href,
      ),
    ),
  );
  assert.ok(
    officialReels.size >= 3,
    `Priteshin së paku 3 burime projektesh nga Instagram; u gjetën ${officialReels.size}.`,
  );
});

test("renders the scalable Albanian catalogue route with enquiry-only controls", async () => {
  const html = await renderedCatalogPage();
  const text = visibleText(html);
  const titleMatch = html.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i);

  assert.ok(titleMatch, "Katalogu duhet të ketë një <title>.");
  assert.match(decodeHtml(titleMatch[1]), /Katalogu.*GAFURI/i);
  assert.match(text, /Pjesë të dokumentuara/i);
  assert.match(text, /Kërko produkt, model ose vit/i);
  assert.match(text, /Kontakto për çmim/i);
  assert.match(text, /Pyet për këtë produkt/i);

  const searchInput = tagWithAttribute(html, "input", "type", "search");
  assert.ok(searchInput, "Katalogut i mungon fusha semantike e kërkimit.");
  assert.ok(elementsWithId(html, "catalog-brand"), "Katalogut i mungon filtri i markës.");
  assert.match(html, /aria-live=["']polite["']/i);
  assert.match(html, /aria-pressed=["']true["']/i);
  assert.match(html, /href=["']tel:\+38349390008["']/i);
  assert.doesNotMatch(
    text,
    /\b(?:add to cart|checkout|shportë|WhatsApp|fake stock|reviews?)\b/iu,
  );
});
