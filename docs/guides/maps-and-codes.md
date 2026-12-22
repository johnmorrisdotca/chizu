---
title: The maps and the codes
section: explanation
order: 24
description: Every map, its entry and size, and the codes.
---

## Maps

| Map | Entry | What it is | Size |
| --- | --- | --- | --- |
| The world | `@johnmorrisdotca/chizu/world` | 173 countries, Natural Earth at 1:110m | 180 kB |
| The world drawn finer | `loadWorldDetail()` from `@johnmorrisdotca/chizu/load` | the same 173 countries on the same canvas, at 1:50m, for a map zoomed in (`mountChizu`'s `detail`) | 1.3 MB, fetched only when asked for |
| A country alone | `@johnmorrisdotca/chizu/countries/<code>` or `loadCountry("<code>")` | 253 countries and territories at 1:50m (1:10m under 60,000 km²), on a canvas of their own whose longer side is 1,000 | 15 kB for Japan, 156 kB for Canada |
| A country's regions | `@johnmorrisdotca/chizu/divisions/<code>` or `loadDivisions("<code>")` | 33 countries, Natural Earth admin-1 at 1:10m; dated maps `vn-2025`, `gb-2025` ([docs/maps.md](../maps.md)) | 203 kB for Germany, 1.8 MB for Russia |
| Japan's prefectures | `divisions/jp` or `loadDivisions("jp")` | 47 prefectures, Natural Earth admin-1 at 1:10m, with Okinawa and the outlying islands in boxes | 187 kB |
| A map's seas, lakes, rivers, mountains and capitals | `@johnmorrisdotca/chizu/features/<map>` or `loadFeatures("<map id>")` | 286 maps' named features on their own canvases: [docs/features.md](../features.md) | 205 kB for the world, 29 kB for Japan's prefectures |

The codes are ISO 3166-1 alpha-2, in lower case in a file's name (`fr`), and Natural Earth's own three letters for the few places that have none. `CHIZU_COUNTRIES` (from `@johnmorrisdotca/chizu/names`) lists every country with its names, and says which have a map of their own regions.

**Notes on the maps**: how Japan's prefectures are numbered, grouped and boxed, what a country alone leaves out (France is the mainland and Corsica) and what the world leaves out, in [docs/maps.md](https://github.com/johnmorrisdotca/chizu/blob/main/docs/maps.md).

## The canvas and the codes

The [map data guide](../map-data.md) explains the canvas, paths, place codes and neighbour lists.

## ISO codes

The [ISO joins](../iso-codes.md) list the codes and exceptions; [map names](../names.md) list every name kept apart from kuni's, with its reason. The [map data guide](../map-data.md#iso-codes) preserves the worked detail.
