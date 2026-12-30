// Builds the volcanoes, the bridges and the plate edges under src/ports-data/: `pnpm data:sights`.
//
//   src/ports-data/volcanoes.data.ts   the volcanoes with the most Wikipedia articles, in that order, with their tier and height
//   src/ports-data/bridges.data.ts     the bridges with the most, and the longest, in that order, with their span and length
//   src/ports-data/plates.data.ts      where the Earth's plates meet, by the two plates, and which of them goes under
//
// SOURCES AND LICENCE (NOTICE.md says what each says).
//   Volcanoes and bridges: Wikidata (CC0), as scripts/wikidata-sights.mjs asked it and kept in scripts/data-wikidata-sights.json.
//   Plate edges: PB2002 (Peter Bird, 2003) as Hugo Ahlenius of Nordpil made it GeoJSON (ODC-By 1.0), the file at the commit in
//   sights-config.mjs, checked against its SHA-256 and fetched once into the cache.
//   A country is the Natural Earth 1:50m country that holds the point (or the nearest within SHORE_KM).
//
// DETERMINISTIC, as build-ports.mjs is: the same files write the same bytes.

import { Buffer } from "node:buffer";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import process from "node:process";

import { cache, root, source } from "./natural-earth.mjs";
import { countryFinder, plainJapanese, slug } from "./places.mjs";
import * as config from "./sights-config.mjs";

const wikidata = JSON.parse(readFileSync(join(root, "scripts", "data-wikidata-sights.json"), "utf8"));
/** An id from a name: an apostrophe leaves no gap, and ø is o. */
const idOf = (name) => slug(name.replace(/['’‘ʻ]/g, "").replace(/ø/gi, "o"));
const rounded = (value, places) => Math.round(value * 10 ** places) / 10 ** places;

/** Which Wikidata answers are kept: the well known, the hand-listed, and the longest bridges. */
const KEPT = {
  volcano: (one) => one.links >= config.FEWEST_ARTICLES.volcano || config.ALSO.volcano.includes(one.q),
  bridge: (one) =>
    one.links >= config.FEWEST_ARTICLES.bridge || one.span >= config.LONG_SPAN || one.length >= config.LONG_BRIDGE,
};

function places(kind, answers, figures, countryOf) {
  const kept = answers.filter((one) => !config.LEFT_OUT[kind].includes(one.en) && KEPT[kind](one));
  const ids = new Set();
  return kept.map((one, index) => {
    const [en, ja] = config.NAMES[one.en] ?? [];
    const [lon, lat] = (config.POINTS[one.en] ?? one.point).slice("Point(".length, -1).split(" ").map(Number);
    const name = en ?? one.en;
    const japanese = ja ?? (one.ja && plainJapanese(one.ja));
    // far from any shape, a volcano in the sea is its one country's
    const country =
      config.COUNTRIES[one.en] ?? (countryOf([lon, lat]) || (one.countries?.length === 1 ? one.countries[0] : ""));
    const id = idOf(name);
    if (ids.has(id)) throw new Error(`two places are ${id}`);
    ids.add(id);
    const answer = { ...one, ...config.FIGURES[one.en] };
    const tier = config.TIER_ENDS[kind].findIndex((end) => index < end) + 1 || 3;
    const found = figures.flatMap((key) => (answer[key] ? [[key, Math.round(answer[key])]] : []));
    return {
      id,
      kind,
      name: { en: name, ...(japanese && { ja: japanese }) },
      country,
      lat: rounded(lat, 4),
      lon: rounded(lon, 4),
      tier,
      ...Object.fromEntries(found),
    };
  });
}

/** The plate edges' file at the pinned commit, from the cache, fetched once and checked against its SHA-256. */
async function plateFile() {
  const { repository, commit, file, sha256 } = config.PLATES;
  const path = join(cache, file);
  if (!existsSync(path)) {
    const url = `${repository.replace("github.com", "raw.githubusercontent.com")}/${commit}/GeoJSON/${file}`;
    console.log(`fetching ${url}`);
    const response = await fetch(url);
    if (!response.ok) throw new Error(`${url}: ${response.status}`);
    mkdirSync(cache, { recursive: true });
    writeFileSync(path, Buffer.from(await response.arrayBuffer()));
  }
  const bytes = readFileSync(path);
  const hash = createHash("sha256").update(bytes).digest("hex");
  if (hash !== sha256) throw new Error(`${file} is not the file this script was written for (sha256 ${hash})`);
  return JSON.parse(bytes.toString("utf8"));
}

/** Each pair of plates once, with its lines. PB2002 joins a pair by "-", or by a slash that leans the way the plate going under dips. */
function plateEdges(file) {
  const edges = new Map();
  for (const { properties, geometry } of file.features) {
    const { Name: name, PlateA: a, PlateB: b, Type: type } = properties;
    const under = name.includes("/") ? b : name.includes("\\") ? a : undefined;
    if ((under !== undefined) !== (type === "subduction")) throw new Error(`${name} is called "${type}"`);
    const id = `${a}-${b}${under === undefined ? "" : `-${under}`}`.toLowerCase();
    if (!edges.has(id)) edges.set(id, { id, plates: [a, b], ...(under && { under }), lines: [] });
    const line = geometry.coordinates.map(([lon, lat]) => [rounded(lon, 2), rounded(lat, 2)]);
    edges.get(id).lines.push(line.filter((at, i) => i === 0 || at.join() !== line[i - 1].join()));
  }
  return [...edges.values()].sort((one, other) => (one.id < other.id ? -1 : 1));
}

function write(file, header, imports, declarations) {
  const text = `/*
 * WRITTEN BY scripts/build-sights.mjs, NEVER BY HAND: run \`pnpm data:sights\` to make it again.
 * ${header}
 * See NOTICE.md.
 */
${imports}

${declarations}
`;
  writeFileSync(join(root, "src", "ports-data", file), text);
  console.log(`src/ports-data/${file}: ${Math.round(text.length / 1000)} kB`);
}

const asJson = (value) => `JSON.parse(${JSON.stringify(JSON.stringify(value))})`;

async function main() {
  const countryOf = countryFinder(await source("ne_50m_admin_0_countries.geojson"));
  const lists = {
    volcanoes: places("volcano", wikidata.volcanoes, ["elevation"], countryOf),
    bridges: places("bridge", wikidata.bridges, ["span", "length"], countryOf),
  };
  for (const [name, list] of Object.entries(lists)) {
    write(
      `${name}.data.ts`,
      `${list.length} ${name}, the best known first: Wikidata (CC0), retrieved ${wikidata.retrieved}.`,
      'import type { ChizuPort } from "../ports.ts";',
      `const places: readonly ChizuPort[] = ${asJson(list)};\n\nexport default places;`,
    );
    const lost = list.filter((one) => one.country === "" || one.name.ja === undefined);
    console.log(`  ${list.length}; no country or no Japanese name: ${lost.map((one) => one.id).join(", ") || "none"}`);
  }
  const edges = plateEdges(await plateFile());
  const names = Object.fromEntries(Object.entries(config.PLATE_NAMES).map(([code, [en, ja]]) => [code, { en, ja }]));
  for (const code of edges.flatMap((edge) => edge.plates)) if (!names[code]) throw new Error(`no name for ${code}`);
  write(
    "plates.data.ts",
    `The edges of the Earth's plates: PB2002 (Peter Bird, 2003), as GeoJSON by Hugo Ahlenius, Nordpil (ODC-By 1.0), ${config.PLATES.repository} at commit ${config.PLATES.commit}, retrieved ${config.PLATES.retrieved}.`,
    'import type { ChizuPlateEdge } from "../plates-entry.ts";',
    `export const names: Readonly<Record<string, { readonly en: string; readonly ja: string }>> = ${asJson(names)};\n\nexport const edges: readonly ChizuPlateEdge[] = ${asJson(edges)};`,
  );
  console.log(`  ${edges.length} pairs of plates, ${edges.filter((edge) => edge.under).length} with one going under`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
