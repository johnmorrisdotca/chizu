---
title: How the engine and generated maps fit together
section: explanation
order: 10
description: Preserved architecture and the boundaries between data, geometry and browser drawing.
---

## Architecture

The engine is plain functions over plain data with no DOM and no dependency. `scripts/build-data.mjs` writes `src/data/` from pinned Natural Earth and Office for National Statistics files, names, ISO codes and capitals from the pinned kuni 国 release, and the feature names fetched by `scripts/wikidata.mjs`. Each entry point is a file of its own, so a server that frames and numbers a map never loads the drawing, and a page that draws one country never loads another. Tests sit beside the code they test (`*.test.ts`). `scripts/` builds the data, the demo and its API reference page, takes the README's pictures and checks the package as npm packs it; `demo/` is the playable page, and `e2e/` its browser tests.

```text
src/
├── index.ts            the engine's entry
├── draw-entry.ts       the drawing's entry
├── mount-entry.ts      the page's entry
├── names-entry.ts      the table of countries' entry
├── cities-entry.ts     the cities' entry: kuni's cities for the city layer
├── airports-entry.ts   the airports' entry: the 600 busiest, from Wikidata
├── harbours-entry.ts   the harbours' entry: Natural Earth's ports
├── runways-entry.ts    the runways' entry: each airport's runways, from OurAirports
├── volcanoes-entry.ts  the volcanoes' entry: the 312 best known, from Wikidata
├── bridges-entry.ts    the bridges' entry: 109 famous or very long ones, from Wikidata
├── plates-entry.ts     the plate edges' entry: Peter Bird's PB2002
├── ports.ts            airports, harbours, volcanoes and bridges: the marks a window shows, and their drawing
├── runways.ts          a runway drawn from its two measured ends
├── element.ts          the map, locator and quiz as custom elements
├── element-base.ts     the shared element: loading a map and drawing it
├── element-define.ts   registers them as tags
├── load-entry.ts       loadCountry and loadDivisions
├── world-entry.ts      the world's entry
├── world-1990-entry.ts the world as it was in 1990, its own entry
├── small-states-entry.ts  the smallest countries as dots, its own entry
├── smallStates.ts      the table of them and `withSmallStates`
├── views-entry.ts      the points of view on disputed places, its own entry
├── views.ts            the types of a view and `withView`
├── viewsLoad.ts        the table of the views and `loadView`
├── world-geo-entry.ts  the world as longitude and latitude, for a spherical projection
├── world-geo-detail-entry.ts  the same from the 1:50m outlines, for a globe zoomed in
├── divisions-geo-entry.ts  a country's regions as longitude and latitude, loaded on demand
├── geo-types.ts        ChizuGeoCollection, ChizuGeoFeature, ChizuGeoProperties
├── types.ts            ChizuMap, ChizuRegion, MapBox and the rest
├── frame.ts            windows, zoom steps, fits
├── insets.ts           regions drawn in boxes of their own
├── wrap.ts             the world that goes round
├── outlines.ts         paths as rings, land under a point, a point on a region's land
├── overlays.ts         lines, marks and shaded areas from latitude and longitude, drawn over the land
├── ringGeometry.ts     rings: the point in a ring, the distance to one, a circle or a segment meeting one
├── handles.ts          numbers beside regions, and in order across the map
├── callouts.ts         numbered circles in open water
├── calloutCosts.ts     the costs and limits the callout placer weighs a place by
├── calloutSpace.ts     where a circle may sit
├── calloutPolish.ts    the slow pass for a printed sheet
├── calloutStarts.ts    where the slow pass starts each leader from
├── layout.ts           layoutCallouts over a whole map
├── distractors.ts      the wrong answers
├── quiz.ts             a question and its choices
├── groups.ts           continents and other groups: cut, framed, toned
├── features.ts         seas, lakes, rivers and the rest: chosen, searched, made a map
├── cities.ts           city names: the ground a window shows, the floor, the placing, the layer
├── svgText.ts          text into a drawing: escaped, and numbers to two places
├── fromText.ts         pasted names to places
├── countries.ts        the table of countries, looked up
├── project.ts          longitude and latitude on a canvas
├── project-fitted.ts   spherical formulas for fitted subdivision maps
├── local.ts            the city scale's projection and the hand-over
├── localMap.ts         a local map from GeoJSON and pictures
├── localGeo.ts         GeoJSON on the canvas
├── localMarker.ts      a picture placed and cleaned
├── localStyle.ts       the city scale's look
├── tags-entry.ts       the "/tags" entry: the kinds of place
├── tags.ts             the kinds of each place, and finding places by them
├── tag-vocabulary.ts   the kinds, with their English and Japanese names and search words
├── strings.ts          the words, in English, Japanese and French
├── style.ts            the drawing's colours
├── draw.ts             a map as SVG text
├── drawFeatures.ts     the features in a drawing, and their names
├── drawLocal.ts        a local map as SVG text
├── drawCallouts.ts     the numbered circles, as SVG
├── mount.ts            a map in a page
├── mountCities.ts      a mounted map's cities, asked for once
├── mountCallouts.ts    where a mounted map's callouts keep out of the buttons
├── mountHover.ts       the place under the pointer, and the place the keyboard reached
├── mountKeys.ts        what each key does to a mounted map
├── mountSmallStates.ts the small countries' dots on a mounted map, fetched when asked for
├── mountSource.ts      the point of view and the small countries a mounted map is drawn with, fetched when asked for
├── mountTypes.ts       what a mounted map is told and what it gives back
├── mountStyle.ts       the page's colours
├── random.ts           the seeded stream
├── version.ts          the version
├── ports-data/         generated by pnpm data:ports, never edited
│   ├── airports.data.ts         the 600 busiest airports
│   ├── runways.data.ts          their open runways
│   ├── harbours.data.ts         the 1,081 harbours
│   ├── volcanoes.data.ts        the 312 volcanoes
│   ├── bridges.data.ts          the 109 bridges
│   └── plates.data.ts           the edges of the 52 plates
└── data/               generated, never edited
    ├── world.data.ts            the world
    ├── world-geo.data.ts        the world as longitude and latitude
    ├── world-geo-detail.data.ts the world as longitude and latitude, from the 1:50m outlines
    ├── world-detail.data.ts     the world drawn finer, for a map zoomed in
    ├── world-1990.data.ts       the world as it was on 1 January 1990
    ├── countries.data.ts        the table of every country
    ├── loaders.data.ts          one import for each country's map
    ├── divisions-geo-loaders.data.ts  one import for each country's regions in degrees
    ├── countries/<code>.data.ts   253 countries, each alone
    ├── divisions/<code>.data.ts   37 subdivision maps
    ├── divisions-geo/<code>.data.ts   35 maps of countries' regions in degrees
    ├── views/<id>.data.ts         2 points of view
    └── features/<map>.data.ts     286 maps' named features
```

## Documentation and generated data

The reference reads the public TypeScript declarations. Public map-resource comments are emitted by scripts/data-docs.mjs through the same data writer, so future data builds keep their examples. The comment refresh command changes only comments, not the upstream data or numeric paths. The local Pagefind index searches the built documentation without a hosted service.
