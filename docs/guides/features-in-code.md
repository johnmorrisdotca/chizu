---
title: Features in code
section: how-to
order: 21
description: Each of the main features, with its code.
---

## Features

- **The world, and 253 countries each on its own.** The world is one canvas of 173 countries, centred on 155°E so the Pacific is not cut; 62 too small for 1:110m are opt-in dots (`/small-states`). Each of the 253 countries and territories is also a map of its own, from 1:50m outlines (1:10m for the small ones, so Singapore and Malta are shapes, not hexagons).
- **The regions of 33 countries**, each its own file, 1,378 in all, from the 50 states and Washington DC to Japan's 47 prefectures ([docs/maps.md](../maps.md) counts each).
- **ISO 3166-2 codes on the regions** (`CA-ON`, `US-TX`, `JP-13`), 1,371 of the 1,378, joined at build time from kuni 国, so figures keyed by ISO code colour the map; the 7 without one are listed in [docs/iso-codes.md](../iso-codes.md).

```ts
import WORLD from "@johnmorrisdotca/chizu/world";
import { loadCountry, loadDivisions } from "@johnmorrisdotca/chizu/load";

console.log(WORLD.regions.length, (await loadCountry("sg"))!.name);   // 173 Singapore
const canada = (await loadDivisions("ca"))!;
console.log(canada.regions.length, canada.regions.find((region) => region.iso === "CA-ON")!.name);   // 13 Ontario
```

- **Seas, lakes, rivers, mountains and capitals**, in optional layers such as `features: ["water"]`. The features have English names, with Japanese names and kana readings where available. Search, frame, select or number them like other places.

```ts
import { loadFeatures } from "@johnmorrisdotca/chizu/load";
import { findFeatures } from "@johnmorrisdotca/chizu";

const [caspian] = findFeatures((await loadFeatures("world"))!.features, "Caspian");
console.log(caspian!.code, caspian!.name, caspian!.kind);   // Q5484 Caspian Sea sea
```

- **Airports and harbours**, `ports` marks the 600 busiest airports and 1,081 harbours, each list its own entry. Most have Japanese names. More marks appear as you zoom in. `runways` draws the runways from their measured ends. [docs/ports.md](../ports.md).

```ts
import WORLD from "@johnmorrisdotca/chizu/world";
import { drawChizu } from "@johnmorrisdotca/chizu/draw";
import { AIRPORTS } from "@johnmorrisdotca/chizu/airports";
import { HARBOURS } from "@johnmorrisdotca/chizu/harbours";

const svg = drawChizu(WORLD, { ports: [...AIRPORTS, ...HARBOURS], language: "ja" });
console.log(AIRPORTS.length, HARBOURS.length, svg.includes('data-port="hnd"'));   // 600 1081 true
```

- **Volcanoes, bridges and plate edges**. The 312 best known volcanoes, each with its height, and 109 famous or very long bridges, each with its span and length, go in `ports` too. `PLATE_EDGES` holds the lines where the Earth's plates meet and says which plate goes under. [docs/volcanoes-bridges-plates.md](../volcanoes-bridges-plates.md).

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
console.log(VOLCANOES.length, BRIDGES.length, svg.includes('data-port="mount-fuji"'));   // 312 109 true
```

- **Names in English and Japanese today.** Every country is named in both, with the everyday short name (アメリカ for アメリカ合衆国) and the reading in kana, and 1,377 of the 1,378 regions have a Japanese name, read from [kuni 国](https://github.com/johnmorrisdotca/kuni) at build time. **Spanish, German and Chinese names are planned and not started**; any other language is a table of your own ([Languages](access.md#languages)).

```ts
import { CHIZU_COUNTRIES, countryByCode } from "@johnmorrisdotca/chizu/names";

const brazil = countryByCode("BR")!;
console.log(CHIZU_COUNTRIES.length, brazil.name, brazil.nameJa);   // 253 Brazil ブラジル
```

- **Framing and zoom in ten steps**, 1× to 10×, a window on a region, a square for an icon, a fit for a group. A region drawn in a box is framed where it is *drawn*, not out in the Pacific.
- **A world that goes round.** East and west never stop: the canvas is drawn again either side of itself wherever the window overhangs.

```ts
import WORLD from "@johnmorrisdotca/chizu/world";
import { drawChizu } from "@johnmorrisdotca/chizu/draw";
import { regionBox } from "@johnmorrisdotca/chizu";
import { loadDivisions } from "@johnmorrisdotca/chizu/load";

const hawaii = regionBox((await loadDivisions("us"))!, "HI", 1.5);
console.log(Math.round(hawaii.width), Math.round(hawaii.height));    // 228 152
const edge = drawChizu(WORLD, { box: { x: 700, y: 0, width: 600, height: 632 } });
console.log(edge.match(/data-code="RU"/g)!.length);                  // 2: Russia again, past the edge
```

- **A callout placer.** Deterministic placement that favours open water, fewer crossings and shorter trips over land.
- **Quiz distractors.** The wrong answers for "which one is this?", tempting for a reason, the same for the same seed.
- **Pasted names to places.** A list somebody typed becomes the regions it names, with what matched nothing said back.
- **Longitude and latitude to the canvas, and back**, held to d3-geo's own to a hundredth of a unit.

```ts
import WORLD from "@johnmorrisdotca/chizu/world";
import { layoutCallouts, pickDistractors, placesFromText, projectPoint } from "@johnmorrisdotca/chizu";

console.log(layoutCallouts(WORLD, { codes: ["BR", "US", "EG", "AU"], radiusRatio: 0.02 }).map((spot) => spot.code));
console.log(pickDistractors(WORLD, "DE", { count: 3 }));                // [ 'LU', 'NL', 'AT' ]: its neighbours first
console.log(placesFromText("Brazil, フランス\nNarnia", WORLD.regions));   // { codes: [ 'BR', 'FR' ], missing: [ 'Narnia' ] }
console.log(projectPoint(WORLD, -46.63, -23.55));                       // São Paulo on the canvas: [ 939.9, 382.7 ]
```

- **The city scale.** A local projection takes a map past the 10× step to a venue: your own GeoJSON, pictures at their true size, callouts and a scale bar. [docs/city.md](../city.md).
- **Drawn as SVG text**, with tones, a colour of your own for any region, labels, insets and callouts, for a server, an email, a build step or `innerHTML`.

```ts
import WORLD from "@johnmorrisdotca/chizu/world";
import { localMap } from "@johnmorrisdotca/chizu";
import { drawChizu, drawLocal } from "@johnmorrisdotca/chizu/draw";

console.log(drawChizu(WORLD, { tones: { BR: "selected" }, language: "en" }).includes('data-code="BR"'));   // true
console.log(drawLocal(localMap({ centre: [-0.1276, 51.5072], widthMetres: 300 }), {}).startsWith("<svg"));   // true
```

- **Dragged and zoomed in any page**: drag, buttons, the wheel or a pinch, arrow keys, a press to choose; words for a screen reader in English, Japanese and French.

```ts no-run
import WORLD from "@johnmorrisdotca/chizu/world";
import { mountChizu } from "@johnmorrisdotca/chizu/mount";

mountChizu(document.getElementById("map")!, { map: WORLD, onSelect: (code) => console.log(code) });
```

- **No required runtime dependencies.** Fixed imports work offline once the files are available. The loaders fetch individual files on demand.
