---
title: Find places by kind
section: how-to
order: 18
description: Search features, airports, harbours, volcanoes, bridges, countries, regions and cities by what they are, in English or Japanese.
---

## Search a list by kind

`findPlaces` takes any list the package gives, so a layer is loaded only when a page asks for it. It matches a code, a name, or a kind in English or Japanese.

```ts
import { loadFeatures } from "@johnmorrisdotca/chizu/load";
import { findPlaces, placeTags } from "@johnmorrisdotca/chizu/tags";

const japan = (await loadFeatures("divisions-jp"))!;
console.log(findPlaces(japan.features, "inland waters").map((one) => one.name).join(", "));
// Lake Biwa, Ishikari River, Tone River, Mogami River
console.log(placeTags(japan.features.find((one) => one.name === "Lake Biwa")!));
// [ 'inland-water', 'lake', 'water' ]
```

"port cities" finds the harbours of `/harbours`, and "sea passages" the straits and channels of a feature layer. `TAGS` lists every kind with its names and search words, and the `tag` option keeps any of several kinds.

## What the kinds are

A feature has a kind from its Natural Earth class, an airport, harbour, volcano or bridge from its layer, a city from whether it is a capital, a country from whether kuni counts it a territory, and a region of a country from Natural Earth's word for it (province, state, prefecture and so on). Where that word misleads, as for Spain's provinces or Russia's krais, the kind is put right. A word with no kind of its own, such as canton, stays a subdivision, and a plateau or plain is a landform that its own name finds. Islands and coasts have no kind, because the data does not say which places are either.
