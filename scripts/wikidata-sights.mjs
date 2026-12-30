// Asks Wikidata (CC0) for the volcanoes and bridges with the most Wikipedia articles, and writes the answers to scripts/data-wikidata-sights.json, which `pnpm data:sights` reads: `pnpm data:sights-wikidata`.
// Run it on purpose, when the names and figures should be brought up to date: the answers are kept in the repository, so the build needs no network.
import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { URLSearchParams } from "node:url";

import { root } from "./natural-earth.mjs";
import { ALSO, FEWEST_ARTICLES, FEWEST_ARTICLES_LONG } from "./sights-config.mjs";

const quantity = (property) => `p:${property}/psn:${property}/wikibase:quantityAmount`;
const KINDS = {
  volcano: { class: "Q8072", few: FEWEST_ARTICLES.volcano, figures: { elevation: quantity("P2044") } },
  bridge: {
    class: "Q12280",
    few: FEWEST_ARTICLES_LONG,
    figures: { span: quantity("P2787"), length: quantity("P2043") },
  },
};
const BATCH = 250;
const idOf = (value) => value.split("/").pop();

async function ask(query) {
  const response = await fetch("https://query.wikidata.org/sparql", {
    method: "POST",
    headers: { "User-Agent": "map-data-build/1.0", Accept: "application/sparql-results+json" },
    body: new URLSearchParams({ query }),
  });
  if (!response.ok) throw new Error(`Wikidata answered ${response.status}`);
  return (await response.json()).results.bindings;
}

async function kind(name) {
  const { class: of, few, figures } = KINDS[name];
  // the classes first: in one question with the details it takes over a minute
  const items = await ask(
    `SELECT DISTINCT ?v ?links WHERE { hint:Query hint:optimizer "None". ?k wdt:P279* wd:${of}. ?st ps:P31 ?k. ?v p:P31 ?st; wikibase:sitelinks ?links. FILTER(?links >= ${few}) }`,
  );
  const also = ALSO[name].length
    ? await ask(
        `SELECT ?v ?links WHERE { VALUES ?v { ${ALSO[name].map((q) => `wd:${q}`).join(" ")} } ?v wikibase:sitelinks ?links }`,
      )
    : [];
  const found = new Map(
    [...items, ...also].map((row) => [idOf(row.v.value), { q: idOf(row.v.value), links: Number(row.links.value) }]),
  );
  const ids = [...found.keys()].sort();
  for (let i = 0; i < ids.length; i += BATCH) {
    const rows = await ask(`SELECT ?v ?en ?ja ?c ?iso ?gone ${Object.keys(figures)
      .map((key) => `?${key}`)
      .join(" ")} WHERE { VALUES ?v { ${ids
      .slice(i, i + BATCH)
      .map((q) => `wd:${q}`)
      .join(" ")} } ?v wdt:P625 ?c.
      OPTIONAL { ?v rdfs:label ?en FILTER(lang(?en) = "en") } OPTIONAL { ?v rdfs:label ?ja FILTER(lang(?ja) = "ja") } OPTIONAL { ?v wdt:P17/wdt:P297 ?iso } OPTIONAL { ?v wdt:P576 ?gone }
      ${Object.entries(figures)
        .map(([key, path]) => `OPTIONAL { ?v ${path} ?${key} }`)
        .join(" ")} }`);
    for (const row of rows) {
      const one = found.get(idOf(row.v.value));
      if (row.en) one.en = row.en.value;
      if (row.ja) one.ja = row.ja.value;
      if (one.point === undefined || row.c.value < one.point) one.point = row.c.value;
      if (row.iso) one.countries = [...new Set([...(one.countries ?? []), row.iso.value])].sort();
      if (row.gone) one.gone = true;
      for (const key of Object.keys(figures))
        if (row[key]) one[key] = Math.max(one[key] ?? Number.NEGATIVE_INFINITY, Number(row[key].value));
    }
  }
  // a point on another world names that world first
  return [...found.values()]
    .filter((one) => one.en && one.point?.startsWith("Point(") && !one.gone)
    .sort((a, b) => b.links - a.links || (a.q < b.q ? -1 : 1));
}

const [volcanoes, bridges] = [await kind("volcano"), await kind("bridge")];
const retrieved = new Date().toISOString().slice(0, 10);
const lines = (list) => `[\n${list.map((one) => `    ${JSON.stringify(one)}`).join(",\n")}\n  ]`;
writeFileSync(
  join(root, "scripts", "data-wikidata-sights.json"),
  `{\n  "retrieved": "${retrieved}",\n  "volcanoes": ${lines(volcanoes)},\n  "bridges": ${lines(bridges)}\n}\n`,
);
console.log(`${volcanoes.length} volcanoes, ${bridges.length} bridges, retrieved ${retrieved}`);
