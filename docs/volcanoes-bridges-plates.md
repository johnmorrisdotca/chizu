# Volcanoes, bridges and plate edges

`drawChizu` and `mountChizu` mark volcanoes and bridges as they do [airports and harbours](ports.md): hand the lists to `ports`. The edges of the Earth's plates are lines, for `overlays` or a globe. Each is an entry of its own, so a page that shows none loads none of the data.

```ts
import WORLD from "@johnmorrisdotca/chizu/world";
import { type ChizuOverlay } from "@johnmorrisdotca/chizu";
import { drawChizu } from "@johnmorrisdotca/chizu/draw";
import { VOLCANOES } from "@johnmorrisdotca/chizu/volcanoes";
import { BRIDGES } from "@johnmorrisdotca/chizu/bridges";
import { PLATE_EDGES } from "@johnmorrisdotca/chizu/plates";

const overlays: ChizuOverlay[] = PLATE_EDGES.flatMap((edge) =>
  edge.lines.map((line) => ({ kind: "line", points: line.map(([lon, lat]) => [lat, lon] as const) })),
);
const svg = drawChizu(WORLD, { ports: [...VOLCANOES, ...BRIDGES], overlays });
console.log(VOLCANOES.length, BRIDGES.length, svg.includes('data-port="mount-fuji"'));
// 312 109 true
```

## What there is

| Entry | Holds | Made from | Size (minified, gzipped) |
| --- | --- | --- | --- |
| `@johnmorrisdotca/chizu/volcanoes` | the 312 best known volcanoes, with their height | Wikidata | 56 kB, 12 kB |
| `@johnmorrisdotca/chizu/bridges` | 109 famous or very long bridges, with their span and length | Wikidata | 23 kB, 6 kB |
| `@johnmorrisdotca/chizu/plates` | the edges of the Earth's 52 plates, 182 pairs, and the plates' names | PB2002, Peter Bird (2003) | 109 kB, 35 kB |

A volcano or a bridge is a `ChizuPort`: `{ id, kind, name: { en, ja }, country, lat, lon, tier }`, a volcano with `elevation` and a bridge with `span` and `length`, all in metres and each left out where it is not known. `country` is the Natural Earth country that holds the point, so a volcano on a border has one of its two, and it is empty for the Crimean Bridge, whose ends states disagree about.

## Which ones, and in what order

- **Order.** By how many Wikipedias have an article: a plain measure of how well known a place is, the same for every country.
- **Volcanoes.** Those with an article in 22 Wikipedias or more, and 19 that Wikidata files only as mountains, islands, lakes or calderas, such as Elbrus, Stromboli and Santorini. Live, sleeping and dead ones alike: the list does not say what may erupt.
- **Bridges.** Those with an article in 30 or more; and, with 14 or more, those with a span of at least 700 m or a length of at least 10 km. A bridge that has fallen or been taken down is left out.
- **Tiers.** A volcano's end at the 50th and the 150th, a bridge's at the 40th and the 90th. `portOptions` chooses among them as it does for airports. On a mounted map a mark is never under 9 pixels across; give `drawChizu` the same with `portOptions: { shownWidth }`, the width in pixels your page shows the map at.

A volcano is a triangle (`--cz-volcano`) and a bridge an arch on its deck (`--cz-bridge`), each with its name as its `<title>`.

## Plate edges

```ts
import { PLATE_EDGES, PLATE_NAMES } from "@johnmorrisdotca/chizu/plates";

const andes = PLATE_EDGES.find((edge) => edge.id === "nz-sa-nz")!;
console.log(andes.plates.map((code) => PLATE_NAMES[code]!.en).join(" and "));
// Nazca Plate and South American Plate
console.log(PLATE_NAMES[andes.under!]!.en, "goes under");
// Nazca Plate goes under
```

An edge is `{ id, plates, under?, lines }`. Its lines are `[longitude, latitude]` points, as in GeoJSON. `under` is the plate that goes under the other, along a subduction zone; where the two part or slide past each other it is absent. Two plates that do both have two records.

**Show `PLATES_CREDIT` where you show the lines.** The data is under the Open Data Commons Attribution License 1.0, which asks for it ([NOTICE.md](../NOTICE.md)). The lines are a model of 2002, drawn for the whole Earth: do not read a street or a building's place from them.
