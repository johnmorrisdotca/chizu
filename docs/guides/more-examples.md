---
title: More examples
section: how-to
order: 23
description: Styling a map and steering it from your code.
---

## A look of your own

The drawing and the mounted map are coloured by custom properties, so a page changes them in CSS and nothing in JavaScript. This one is a map of a night sky.

```css
.chizu {
  --cz-sea: #101a2e;
  --cz-land: #2c3e5c;
  --cz-line: #6d86b0;
  --cz-selected: #ffd23f;
  --cz-ink: #e8eefc;
}
.chizu-map { --czm-accent: #ffd23f; }
```

## A map you steer from your own code

A mounted map is an object: choose, show, tone and count, and listen for every move.

```ts no-run
import WORLD from "@johnmorrisdotca/chizu/world";
import { mountChizu } from "@johnmorrisdotca/chizu/mount";

const mount = mountChizu(document.querySelector<HTMLElement>("#map")!, {
  map: WORLD,
  selectable: false,                                  // a quiz: looked at, not chosen
  onView: (view) => console.log(view.zoom, view.box),
});
mount.show(["FR", "DE"]);                             // zoom to a pair
mount.set({ tones: { FR: "correct", DE: "wrong" } }); // colour them
mount.zoomBy(1);                                      // one step in
mount.reset();                                        // the whole map again
mount.destroy();                                      // when the page lets it go
```

## Seas, lakes and rivers

`loadFeatures` fetches a map's named features; `findFeatures` finds one by English, Japanese or kana; `drawChizu` draws the water and lights it; and `featureMap` makes the layer a map, so a quiz asks "which sea is this?". The example is in [docs/features.md](../features.md#seas-lakes-and-rivers-in-code).

## A country's regions, one at a time

Every country is its own file, so a page that draws one country never loads another. `loadCountry` is a country alone and `loadDivisions` is its regions; the example is in [docs/maps.md](../maps.md#a-countrys-regions-one-at-a-time).
