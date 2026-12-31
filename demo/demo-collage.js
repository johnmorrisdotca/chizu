// The map the demo opens on: the United States, Japan and Italy side by side, each scaled and moved to its own place on
// one canvas. It is an ordinary map to the rest of the page, so its places are pressed, listed, numbered and asked
// about as any country's are. A place's code has its country's in front, since two countries may use the same short one.

import { GROUP_COLOURS } from "./demo-core.js";
import { regionGroups } from "./dist/index.js";
import { loadDivisions } from "./dist/load-entry.js";

export const COLLAGE = "collage";

const WIDTH = 1000;
const HEIGHT = 760;
const PLACED = [
  { code: "us", name: "United States", nameJa: "アメリカ", x: 0, y: 6, scale: 0.6 },
  { code: "jp", name: "Japan", nameJa: "日本", x: 566, y: 0, scale: 0.43 },
  { code: "it", name: "Italy", nameJa: "イタリア", x: 372, y: 395, scale: 0.315 },
];

const round = (value) => Math.round(value * 100) / 100;

function placed(map, { code, name, nameJa, x, y, scale }) {
  const across = (value) => round(value * scale + x);
  const down = (value) => round(value * scale + y);
  const box = (one) => ({
    x: across(one.x),
    y: down(one.y),
    width: round(one.width * scale),
    height: round(one.height * scale),
  });
  const codeOf = (one) => `${code.toUpperCase()}-${one}`;
  return {
    regions: map.regions.map((region) => ({
      ...region,
      code: codeOf(region.code),
      group: name,
      groupJa: nameJa,
      groupAliases: undefined,
      path: region.path.replace(/(-?[\d.]+),(-?[\d.]+)/g, (_, left, top) => `${across(left)},${down(top)}`),
      bbox: [across(region.bbox[0]), down(region.bbox[1]), across(region.bbox[2]), down(region.bbox[3])],
      centroid: [across(region.centroid[0]), down(region.centroid[1])],
      neighbors: region.neighbors.map(codeOf),
    })),
    insets: map.insets.map((inset) => ({
      ...inset,
      code: codeOf(inset.code),
      box: box(inset.box),
      ...(inset.within ? { within: box(inset.within) } : {}),
      ...(inset.outlyingBelow === undefined ? {} : { outlyingBelow: down(inset.outlyingBelow) }),
    })),
  };
}

export async function loadCollage() {
  const maps = await Promise.all(PLACED.map((one) => loadDivisions(one.code)));
  const parts = maps.map((map, index) => placed(map, PLACED[index]));
  return {
    id: COLLAGE,
    kind: "divisions",
    name: "United States, Japan and Italy",
    nameJa: "アメリカ・日本・イタリア",
    regionName: "Place",
    regionNamePlural: "Places",
    viewBox: `0 0 ${WIDTH} ${HEIGHT}`,
    width: WIDTH,
    height: HEIGHT,
    wraps: false,
    projection: { kind: "other", description: "three maps, each with a projection and a scale of its own" },
    insets: parts.flatMap((part) => part.insets),
    source: maps[0].source,
    regions: parts.flatMap((part) => part.regions),
  };
}

/** Each country in a colour of its own; no tones for any other map. */
export function countryTones(map) {
  if (map.id !== COLLAGE) return {};
  return Object.fromEntries(
    regionGroups(map).flatMap((group, index) =>
      group.codes.map((code) => [code, `group${(index % GROUP_COLOURS.light.length) + 1}`]),
    ),
  );
}
