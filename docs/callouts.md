# Numbered callouts

`layoutCallouts(map, request)` puts a numbered circle for each region asked for in the open space between and around the land, and gives back where each leader starts and where its circle sits:

```ts no-check
const spots = layoutCallouts(map, {
  codes: ["BY", "NW", "SL"],   // the regions, numbered in this order
  box,                         // the window the map is drawn in; default the whole map
  radiusRatio: 0.03,           // the circle's radius as a positive share of the window's width
  polish: true,                // finish with the slow pass for a printed sheet
  keepOut: { bottom: 200, right: 40 },   // a corner to keep clear, for a credit line
  numbering: "west-to-east",   // or "given", the default
});
// [{ code: "BY", number: 1, start: [x, y], circle: [x, y], radius }, …]
```

Placement favours open water, fewer leader crossings and shorter trips over land. The search checks the coastline itself, so an inland sea or a bay can make room for a circle. In a crowded window circles can overlap or cover land. Each leader starts at an anchor on the region's land or, for a named feature, at the feature's anchor.

`polish: true` uses a seeded search to improve clearance and find better coastal starting points. It can take a few seconds on a crowded sheet. Numbering follows the request with `given`, so a skipped place can leave a gap. With `west-to-east`, the visible places are numbered by their drawn starting points.

`placeCallouts`, `calloutSpaces` and `calloutFaults` are the lower levels: the placement over any list of centroids and rings, the places a circle may sit, and the count of crossings and near-misses a sheet is held to.
