---
title: Entry points, theming and limits
section: explanation
order: 26
description: Every entry point, every colour property and every limit.
---

## Entry points

| Entry | What it holds |
| --- | --- |
| `@johnmorrisdotca/chizu` | The engine: `wholeMapBox`, `zoomBox`, `focusBox`, `regionBox`, `zoomToFit`, `shapeGlyphBox`, `MAP_ZOOM_LEVELS`; `insetFor`, `insetTransform`; `wrapOffsets`, `wrapIntoBox`; `overlaysSvg`; `mapOutlines`, `parseMapRings`, `landAnchor`, `pointInRing`; `layoutCallouts`, `placeCallouts`, `calloutFaults`; `findQuestion`, `pickDistractors`, `distractorScore`; `placesFromText`; `featureMap`, `featuresShown`, `findFeatures`, `featureKindName`, `featureKindOf`; `placeCities`, `cityPopulationFloor`, `windowKilometres`; `placePorts`, `portsInTier`, `portTierFor`, `portName`, `runwaysSvg`; `projectPoint`, `unprojectPoint`; `nameOf`, `chizuSay`, `CHIZU_STRINGS`; `seededRandom`, `shuffled`; `VERSION` |
| `@johnmorrisdotca/chizu/element` | `ChizuMapElement`, `ChizuLocator`, `ChizuQuiz`, `defineMap`, `defineLocator`, `defineQuiz`, `loadElementMap`, `readMapData`, `CHIZU_ELEMENT_OPTION_KEYS`; `ChizuElementOptions` |
| `@johnmorrisdotca/chizu/element/define` | registers `<chizu-map>`, `<chizu-locator>` and `<chizu-quiz>` |
| `@johnmorrisdotca/chizu/draw` | `drawChizu`, `CHIZU_STYLE` |
| `@johnmorrisdotca/chizu/mount` | `mountChizu`, `ensureChizuMapStyle`, `CHIZU_MAP_STYLE` |
| `@johnmorrisdotca/chizu/tags` | `TAGS`, `placeTags`, `findPlaces`: [find places by kind](find-by-kind.md) |
| `@johnmorrisdotca/chizu/names` | `CHIZU_COUNTRIES`, `CHIZU_SOURCE`, `countryByCode`, `countriesFromText` |
| `@johnmorrisdotca/chizu/cities` | `loadKuniCities`, `CHIZU_CITY_TIERS`: kuni's cities for `drawChizu`'s `cities` (needs the optional peer `@johnmorrisdotca/kuni` 1.6.0 or later; its size is measured with kuni bundled in) |
| `@johnmorrisdotca/chizu/airports` | `AIRPORTS`, `AIRPORT_TIER_ENDS`, `AIRPORTS_CREDIT`: for `drawChizu`'s `ports` |
| `@johnmorrisdotca/chizu/harbours` | `HARBOURS`, `HARBOURS_CREDIT`: for `ports` |
| `@johnmorrisdotca/chizu/volcanoes` | `VOLCANOES`, `VOLCANOES_CREDIT`: for `ports` |
| `@johnmorrisdotca/chizu/bridges` | `BRIDGES`, `BRIDGES_CREDIT`: for `ports` |
| `@johnmorrisdotca/chizu/plates` | `PLATE_EDGES`, `PLATE_NAMES`, `PLATES_CREDIT`: where the Earth's plates meet, for `overlays` |
| `@johnmorrisdotca/chizu/runways` | `RUNWAYS`, `RUNWAYS_CREDIT`: for `drawChizu`'s `runways` |
| `@johnmorrisdotca/chizu/load` | `loadCountry`, `loadDivisions`, `loadFeatures`, `loadWorldDetail`, `COUNTRY_CODES`, `DIVISIONS_CODES`, `FEATURE_MAPS` |
| `@johnmorrisdotca/chizu/world` | the world, as the default export and as `WORLD` |
| `@johnmorrisdotca/chizu/world-1990` | the world of 1 January 1990, as the default export and as `WORLD_1990` |
| `@johnmorrisdotca/chizu/small-states` | `withSmallStates`: 62 small countries as dots |
| `@johnmorrisdotca/chizu/views` | `withView`, `loadView`, `CHIZU_VIEWS`: points of view |
| `@johnmorrisdotca/chizu/views/*` | one view's changes (`ukr`, `jpn`), as the default export |
| `@johnmorrisdotca/chizu/world-geo` | the world as longitude/latitude GeoJSON for a spherical projection, as the default export and as `WORLD_GEO` |
| `@johnmorrisdotca/chizu/world-geo-detail` | the 1:50m world in degrees, as the default export and as `WORLD_GEO_DETAIL` |
| `@johnmorrisdotca/chizu/divisions-geo` | `loadDivisionsGeo`, `DIVISIONS_GEO_CODES` |
| `@johnmorrisdotca/chizu/divisions-geo/<code>` | one country's regions in degrees, as the default export |
| `@johnmorrisdotca/chizu/countries/<code>` | one country alone, as the default export |
| `@johnmorrisdotca/chizu/divisions/<code>` | one country's regions, as the default export |
| `@johnmorrisdotca/chizu/features/<map>` | one map's seas, lakes, rivers, landforms, peaks and capitals (`world`, `divisions-jp`), as the default export |

Every function is pure: it returns new values and never changes what it was given.

## Theming

Nothing here is branded. The drawing and the mounted map are coloured by custom properties, and a page sets only the ones it wants different. They follow the device's light or dark setting; `data-theme="light"` or `"dark"` on `<html>` forces one.

**The drawing** (`drawChizu`), custom properties on `.chizu`:

| Property | What it colours | Light | Dark |
| --- | --- | --- | --- |
| `--cz-sea` | the sea | `#cfe3ee` | `#18303d` |
| `--cz-land` | land | `#e9e1c8` | `#4a4a3d` |
| `--cz-line` | a border | `#5d5a50` | `#aaa592` |
| `--cz-inset` | the dashed frame of an inset | `#7a766a` | `#8f8b7a` |
| `--cz-ink` | a printed name | `#1f2320` | `#ece8dc` |
| `--cz-selected` | the tone `selected` | `#ffd23f` | `#a8841a` |
| `--cz-correct` | the tone `correct` | `#9bd6a8` | `#2f6b45` |
| `--cz-wrong` | the tone `wrong` | `#f0a99b` | `#8a3a2c` |
| `--cz-hint` | the tone `hint` | `#b7dcf4` | `#2d5a78` |
| `--cz-muted` | the tone `muted` | `#d9d5c6` | `#3a3a30` |
| `--cz-faint` | the tone `faint` | `#f3efe4` | `#55554a` |
| `--cz-callout` | a callout's circle | `#ffffff` | `#ece8dc` |
| `--cz-callout-ink` | a callout's number | `#1f2320` | the same |
| `--cz-leader` | a leader line and its dot | `#3a3d38` | `#ece8dc` |
| `--cz-halo` | the halo round a printed name | `#f7f3e8` | `#1d201e` |
| `--cz-marine` | a sea, under the land | `#cfe3ee` | `#18303d` |
| `--cz-water` | a lake and a river | `#a6cde6` | `#2f6283` |
| `--cz-water-ink` | the name of water | `#2b5d84` | `#9fcbe8` |
| `--cz-feature-line` | a landform's name and outline, a peak | `#6b5d45` | `#cdbd97` |
| `--cz-feature-selected` | a chosen feature | `#4f9bd6` | `#3f8cc6` |
| `--cz-airport` | an airport's mark | `#2f78b5` | `#7cc4ff` |
| `--cz-harbour` | a harbour's ring | `#1f8a6a` | `#5fd3a6` |
| `--cz-volcano` | a volcano's mark | `#c4472b` | `#ff8a66` |
| `--cz-bridge` | a bridge's mark | `#7a4fa3` | `#c9a2f2` |
| `--cz-runway` | a runway | `#4b4f58` | `#b9bdc7` |
| `--cz-font` | the font of names and numbers | the system's, with Hiragino and Noto Sans JP for Japanese | the same |

**The mounted map** (`mountChizu`), custom properties on `.chizu-map`:

| Property | What it colours | Light | Dark |
| --- | --- | --- | --- |
| `--czm-ink` | the buttons' ink and the line of words | `#1f2320` | `#ece8dc` |
| `--czm-surface` | the buttons | `#fbf8f1` | `#1d201e` |
| `--czm-rule` | the frame and the buttons' outline | `#bdb6a4` | `#4a4d46` |
| `--czm-accent` | the focus ring | `#b5452c` | `#ff8a6b` |

The parts of the drawing carry classes (`cz-region`, `cz-land`, `cz-sea`, `cz-inset`, `cz-label`, `cz-callout`, `cz-leader`, `cz-callout-circle`, `cz-callout-number`, `cz-tone-<name>`) for anything a property cannot reach. The demo's page is the worked example, on the family's stylesheet, `@johnmorrisdotca/kazoku-ui/family.css`.

## Limits

All of these are held by tests, and the ones with a name are exported.

| Limit | Value | Where |
| --- | --- | --- |
| Zoom | ten steps, 1× to 10× | `MAP_ZOOM_LEVELS` |
| The world | 173 countries on a canvas 1,000 wide and 489 tall | `WORLD` |
| Countries alone | 253, on a canvas whose longer side is 1,000 | `CHIZU_COUNTRIES` |
| Countries with regions | 33 | `DIVISIONS_CODES` |
| Dated maps of regions | 2 (`VN-2025`, `GB-2025`) | `DIVISIONS_CODES` |
| A callout's circle | 3% of the window's width unless asked otherwise | `CALLOUT_RADIUS_RATIO` |
| Callouts that cross | none, for the maps and lists the tests place, polished or not | `calloutFaults` |
| Wrong answers | 3 unless asked otherwise, drawn from the best `count + 3` | `pickDistractors` |
| Window copies drawn on the world | at most 4, however wrong the window | `wrapOffsets` |

Placing callouts takes about 70 ms for twenty countries and 240 ms for France's 96 départements (on a laptop); `polish: true` adds up to a few seconds. Nothing here runs on a timer, and a mounted map draws only when it is moved, zoomed or told something new.
