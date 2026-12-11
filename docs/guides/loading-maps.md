---
title: Load only the maps you need
section: how-to
order: 2
description: Select the correct country, subdivision and feature resources without joining unrelated canvases.
---

## Select a resource

`/countries/jp` is Japan’s outline as one region. `/divisions/jp` is its prefectures. Their codes, canvas sizes, projection and insets serve different jobs. The world has coarse outlines; the loader can fetch finer world geometry for interactive zooming. Names and groups are available independently from `/names`. Each country of `/world-geo` and `/world-geo-detail` has `labelLon` and `labelLat`, the point in degrees to put its label at, and `nameShortJa`, a shorter Japanese name where `nameJa` is long.

```ts
import { loadCountry, loadDivisions, loadFeatures, COUNTRY_CODES, DIVISIONS_CODES } from "@johnmorrisdotca/chizu/load";
const country=await loadCountry("JP");
const divisions=await loadDivisions("jp");
const features=divisions?await loadFeatures(divisions):null;
console.log(COUNTRY_CODES.length,DIVISIONS_CODES.length,country?.id,divisions?.regions.length,features?.map);
```

Codes are case-insensitive in the country/division loaders. Unknown resources return `null`; a failed dynamic import is an error to handle at your application boundary. `FEATURE_MAPS` lists existing layer ids. A feature layer belongs to the map named by its `map` field.

## The United Kingdom: gb and gb-2025

The United Kingdom has two maps of regions. `gb-2025` (`/divisions/gb-2025`, `loadDivisions("gb-2025")`) is the current one: England's, Scotland's and Wales's councils of 2025 from the Office for National Statistics, among them Cumberland, Westmorland and Furness, North and West Northamptonshire and Bournemouth, Christchurch and Poole, with Northern Ireland drawn as on `gb`. `gb` (`/divisions/gb`) is Natural Earth's, with the councils as they were before the reforms of 2019 to 2023, and stays exactly as it was so that no region code disappears from it. At the next major release the default flips: `gb` becomes the councils of 2025.

```ts
import { loadDivisions, DIVISIONS_CODES } from "@johnmorrisdotca/chizu/load";
const uk=await loadDivisions("gb-2025");
console.log(DIVISIONS_CODES.includes("GB-2025"),uk?.id,uk?.regions.some((region)=>region.name==="Cumberland"));
```

Its regions in degrees are `/divisions-geo/gb-2025`, its features `/features/divisions-gb-2025`. In Chizu's data, Cumberland and Westmorland and Furness use their ONS codes (`E06000063`, `E06000064`) and omit `iso`.

Where those boundaries come from is on `CHIZU_SOURCE` (`@johnmorrisdotca/chizu/names`): it names both Natural Earth and the Office for National Statistics. The Open Government Licence v3.0 requires the attribution statement the provider specifies, and `CHIZU_SOURCE.ons.attribution` quotes it: "Source: Office for National Statistics licensed under the Open Government Licence v.3.0" and "Contains OS data © Crown copyright and database right 2025".

## Fixed imports or dynamic loaders

Use a fixed resource import when the page always draws it. Use `loadCountry`, `loadDivisions` and `loadFeatures` when the visitor chooses. The explicit named resource exports document the same paths supported by the wildcard exports; their data and order are unchanged.

## The United States and Canada on one map

Use `loadDivisions("us-ca")` or import `@johnmorrisdotca/chizu/divisions/us-ca`. Alaska adjoins Canada, and Hawaii has its own inset. The two countries keep their subdivision codes and names. `projectPoint(map, lon, lat)` places a pin in either country, and `unprojectPoint(map, x, y)` reads its coordinates back. The same functions work on `us` and `ca` individually, including the Alaska and Hawaii insets on `us`.

```ts
import map from "@johnmorrisdotca/chizu/divisions/us-ca";
import { projectPoint } from "@johnmorrisdotca/chizu";

const ottawa = projectPoint(map, -75.6972, 45.4215);
console.log(map.id, map.regions.length, ottawa !== null);
// divisions-us-ca 64 true
```

## Vietnam: the 63 provinces and the 34 of 2025

Vietnam has two maps of its regions. `/divisions/vn` is Natural Earth's 63 provinces and cities, as they were until 30 June 2025. `/divisions/vn-2025` is the 34 provinces and cities of Resolution 202/2025/QH15, which is current law: their governments began work on 1 July 2025. It is drawn from the same outlines, joined along the old borders, so the two maps share a canvas and a projection.

```ts
import { loadDivisions } from "@johnmorrisdotca/chizu/load";
const now = (await loadDivisions("vn-2025"))!;
const before = (await loadDivisions("vn"))!;
console.log(now.regions.length, before.regions.length);
// 34 63
```

`vn` stays the 63 until the next major version, when it becomes the 34. In Chizu's data the 23 merged provinces and cities omit `iso`. Use Chizu's `code` when attaching figures to the map. Each merged unit keeps the code of the old province whose name it took (Tuyên Quang is `07`). Vietnam's domestic statistics use a separate code system. [Vietnam's domestic province codes](../iso-codes.md#vietnams-domestic-province-codes).

See [map data](../map-data.md), [ISO codes](../iso-codes.md) and [the country naming rules](../names.md).
