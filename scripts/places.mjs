// What the airports, harbours, volcanoes and bridges share when they are built: a point's country, a name's id, a Japanese label without its brackets.
import { geoContains, geoDistance } from "d3-geo";

import { SHORE_KM } from "./ports-config.mjs";

const EARTH_KM = 6371;

/** The country (ISO 3166-1 alpha-2) of a point: the one that holds it, else the nearest within SHORE_KM, else "". */
export function countryFinder(countries) {
  const list = countries.features.map((feature) => {
    const p = feature.properties;
    // Natural Earth's own three-letter code stands in for Northern Cyprus and Somaliland, which have no ISO code (as in world-geo).
    const code =
      [p.ISO_A2, p.ISO_A2_EH].find((one) => /^[A-Z]{2}$/.test(one ?? "")) ??
      (["CYN", "SOL"].includes(p.ADM0_A3) ? p.ADM0_A3 : "");
    return { code, feature };
  });
  const vertices = (geometry) => geometry.coordinates.flat(geometry.type === "MultiPolygon" ? 2 : 1);
  return (point) => {
    const inside = list.find(({ code, feature }) => code !== "" && geoContains(feature, point));
    if (inside) return inside.code;
    let nearest = { code: "", km: SHORE_KM };
    for (const { code, feature } of list) {
      if (code === "") continue;
      for (const vertex of vertices(feature.geometry)) {
        const km = geoDistance(point, vertex) * EARTH_KM;
        if (km < nearest.km) nearest = { code, km };
      }
    }
    return nearest.code;
  };
}

/** A name as an id: lower case, accents folded, letters and digits joined by hyphens. */
export const slug = (name) =>
  name
    .normalize("NFKD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/** A Japanese label without the disambiguation in brackets Wikidata keeps on some (ソロン (インドネシア)). */
export const plainJapanese = (label) => label.replace(/\s*[(（][^)）]*[)）]$/, "");
