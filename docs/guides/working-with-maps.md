---
title: Working with maps
section: how-to
order: 25
description: Framing, quizzes, groups, pasted names, coordinates, cities, drawing and mounting.
---

## Framing a map

The full reference and examples are in the linked guide. See [Framing a map](../framing-a-map.md).

## Which one is this?

```ts no-check
import { findQuestion, pickDistractors, seededRandom } from "@johnmorrisdotca/chizu";

pickDistractors(WORLD, "DE", { count: 3 });    // ["LU", "NL", "AT"]: its neighbours first
pickDistractors(WORLD, "JP", { count: 3 });    // ["KP", "KR", "TW"]: nothing touches Japan, so whatever is nearest
findQuestion(WORLD, "FR", seededRandom(7));    // the target and its choices in an order the seed fixes
```

A wrong answer is scored 100 for a land neighbour, 60 for sharing a group and up to 40 for being close (`distractorScore`). With a `random` stream the best few are shuffled and cut so the same country is not asked with the same company every time; without one the answer is simply the best `count`. `among` limits the places that may be offered.

## Continents and other groups

A group of places is a list of codes, and `groupMap`, `groupBox` and `groupTones` cut a map down to one, frame it and fade the rest: a continent, a UN M49 subregion, the regions of Japan, Canada or the United States, or a list a page names itself. The worked example, `CHIZU_CONTINENTS`, `CHIZU_SUBREGIONS` and `regionGroups(map)` are in [Continents and other groups](../groups.md).

## Pasted names

`placesFromText(text, map.regions)` is shown under [Features in code](features-in-code.md). It matches English, Japanese, short Japanese and kana readings regardless of case or surrounding space, and reports unmatched items. Commas and middle dots can separate names or belong to one, as in トリニダード・トバゴ (Trinidad and Tobago). `optionalEnding` lets a pasted prefecture leave off its 県 or 府 (`/[県府都道]$/u`). `countriesFromText` searches the table of every country the same way.

## Longitude and latitude

`projectPoint(WORLD, 139.69, 35.69)` is Tokyo on the world's canvas, `[457.5, 212.5]`, and `unprojectPoint` goes back. Both work on subdivision maps and their insets. Use `loadDivisions("us-ca")` to put US and Canadian points on one map. See [the map data guide](../map-data.md#longitude-and-latitude).

`@johnmorrisdotca/chizu/world-geo` is the same world before any projection: a GeoJSON `FeatureCollection` of 177 features (Natural Earth 5.1.2, 1:110m) in WGS84 `[longitude, latitude]` degrees, for d3-geo's `geoOrthographic` or any spherical view: the 173 countries of `WORLD` and four it leaves out (`AQ`, `TF`, `CYN`, `SOL`). It is its own entry (172 kB minified, 46 kB gzipped), so a flat map never loads it. Zoomed in, `world-geo-detail` (1:50m) and `divisions-geo/<code>` are the same in degrees: [docs/maps.md](../maps.md). Every country of `world-geo` and `world-geo-detail` also has `labelLon` and `labelLat`, the point in degrees where its label goes, and `nameShortJa`, the short Japanese name where `nameJa` is long.

```ts
import WORLD_GEO from "@johnmorrisdotca/chizu/world-geo";

const japan = WORLD_GEO.features.find((feature) => feature.properties.code === "JP")!;
console.log(WORLD_GEO.features.length, japan.properties.iso3, japan.properties.nameJa); // 177 JPN 日本
```

## The city scale

Natural Earth stops at about a kilometre. Past it, `localMap` makes a map of a city or a venue from the GeoJSON and pictures you pass, in a transverse Mercator centred on the place (a canvas unit is `metresPerUnit` metres, held to the ellipsoid's own distances within 0.5%), and `drawLocal` draws it. Nothing is fetched and no map data is added: you pass the credit lines. [docs/city.md](../city.md) has all of it.

```ts
import { localMap } from "@johnmorrisdotca/chizu";
import { drawLocal } from "@johnmorrisdotca/chizu/draw";

const pitch = '<svg viewBox="0 0 100 60"><rect width="100" height="60" fill="#9bd18a"/></svg>';
const map = localMap({ centre: [139.7006, 35.7004], widthMetres: 300, markers: [{ at: [139.7006, 35.7004], svg: pitch, bearing: 30, name: "Pitch" }], credits: ["Pitch made up for this example"] });
console.log(drawLocal(map, { labels: true }).includes(">Pitch</text>"));
```

```text
true
```

## Drawing a map

```ts no-check
import { drawChizu } from "@johnmorrisdotca/chizu/draw";

drawChizu(map, {
  box,                                      // a window; default the whole map
  language: "ja",                           // names for a screen reader and the labels
  tones: { BY: "selected", NW: "correct" }, // selected, correct, wrong, hint, muted, faint, or any name x for the class cz-tone-x
  colors: { BY: "#2f6b4f", NW: "teal" },    // a fill of your own for a region; docs/colours.md
  callouts: ["BY", "NW", "SL"],             // or a full request, as layoutCallouts takes it
  labels: true,                             // names on the land, where they fit; or a list of codes
  interactive: true,                        // every region a thing to press
  cities: await loadKuniCities(),           // dots and names, more as the window closes in; from /cities
  cityOptions: { minPopulation: 500_000 },  // a fixed floor; labels: false draws the dots alone
  overlays: [{ kind: "mark", at: [35.68, 139.69], label: "Tokyo" }], // lines, marks and areas from lat/lon; docs/guides/overlays.md
  style: true,                              // carry CHIZU_STYLE inside, so the drawing stands alone as an image
});
```

It is a string, so it works on a server, in a build step, in an email or in `innerHTML`. Each region is a `<g class="cz-region" data-code="…">` with a `<title>` and a `<path class="cz-land">` for each piece, and a window that overhangs the world's seam draws the land again on the far side.

## Playing with a map in a page

```ts no-check
import { mountChizu } from "@johnmorrisdotca/chizu/mount";

const mount = mountChizu(element, { map, language: "ja", onSelect: (code) => …, onView: (view) => … });
mount.select("BY");   // choose a region and zoom to it
mount.show(["BY", "BW"]);   // look at these
mount.set({ tones: { BY: "correct" }, callouts: ["BY", "NW"] });
mount.setMap(otherMap);
mount.zoomBy(1);
mount.reset();
mount.destroy();
```

| Input | What it does |
| --- | --- |
| Drag | moves the map; a drag past the edge stops at it (not on the world, which goes round) |
| The `+`, `−` and `⌂` buttons | zoom in and out in ten steps, and back to the whole map |
| The wheel over the map, or a pinch | zoom a step about the pointer. With the pointer elsewhere the page scrolls, and a wheel that starts with the zoom already at its end scrolls the page too |
| A press | chooses a region (and a second press on it, none) |
| Arrow keys, `+`, `-`, `0` | move, zoom, and show the whole map, with the map focused |

`cities`, `cityOptions` and `overlays` are as `drawChizu` takes them ([cities](city-names.md), [overlays](overlays.md)). `selectable: false` makes the map only looked at, which a quiz wants. Callouts are placed again for the window as it is after each move, and keep out from under the buttons.
