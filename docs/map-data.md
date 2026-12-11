# The canvas, place codes and ISO joins

### The canvas and the codes

A map's canvas is `0 0 width height`, `viewBox` says so, and a region's `path` is `M x,y L x,y … Z` with one piece for each part (an island is a piece), to two decimals. A region's `code` is its ISO 3166-1 alpha-2 code on the world, and on a country's regions the code Natural Earth gives (a postal code, the ISO 3166-2 part, or a number), or the prefecture number in Japan. On a country's regions, `iso` is the full ISO 3166-2 code (`CA-ON`), the one kuni has: see [ISO codes](#iso-codes) below. `neighbors` lists the regions that share a border point with it. `group` is the continent on the world and the larger part of the country on a map of regions, and is what quiz distractors use. `territoryPart` is true on a region that is drawn but is no country (Siachen Glacier, `KAS`; Ashmore and Cartier Islands, `ATC`; the Indian Ocean Territories, `IOA`, which have no ISO 3166-1 code): quizzes never ask about it or offer it, and a map's drawing is the same.

### Longitude and latitude

`projectPoint(map, lon, lat)` takes degrees in `[longitude, latitude]` order and returns `[x, y]` in the map's native SVG units. `unprojectPoint(map, x, y)` returns the longitude and latitude. Both use the fitted settings stored in `map.projection` and need no runtime projection library.

The world uses Miller and an individual country outline uses Lambert azimuthal equal-area. Subdivision maps use the projection fitted to their outlines. The US uses Albers equal-area for the lower 48 and a separate equal-area conic for each of Alaska and Hawaii. Canada uses Lambert conformal conic. Japan uses Mercator, with its outlying islands placed in separate boxes. The other country subdivision maps use spherical transverse Mercator or a conic projection. The formulas follow [Snyder's USGS manual](https://pubs.usgs.gov/publication/pp1395).

On maps with insets, `projectPoint` places a location covered by an inset inside its drawn bounds. `unprojectPoint` uses the inset projection there. The bounds are rectangular and may include water. The margins inside the inset frame and points between the boxes on an inset-only map such as `um-islands` have no coordinates. A custom map with `kind: "other"` and no fitted settings still returns `null`.

```ts
import { projectPoint, unprojectPoint } from "@johnmorrisdotca/chizu";
import { loadDivisions } from "@johnmorrisdotca/chizu/load";

const map = (await loadDivisions("us-ca"))!;
const ottawa = projectPoint(map, -75.6972, 45.4215)!;
console.log(unprojectPoint(map, ...ottawa)?.map((degree) => degree.toFixed(4)).join(", "));
// -75.6972, 45.4215
```

### ISO codes

Every region of a country carries `iso`, its ISO 3166-2 code from kuni, the current one where Natural Earth's is out of date (Paris is `FR-75C`, Silesia `PL-24`); where Natural Earth draws one ISO subdivision as several regions, each carries the code of the one it lies in (County Dublin's four councils are all `IE-D`). [docs/iso-codes.md](https://github.com/johnmorrisdotca/chizu/blob/main/docs/iso-codes.md) says how each code is chosen. Norway's counties, drawn as they were before 2020, carry the codes of the counties of 2024 they lie in. Vietnam's map of 2025 (`divisions/vn-2025`) has 23 merged provinces and cities with no code until ISO 3166-2 gives them one; each keeps the code of the old province whose name it took as its `code`. 7 of the 1,378 regions of the 33 countries' maps have no code: a county split since (Northamptonshire), a territory with none (Jervis Bay), and a few more. `gb-2025`, the United Kingdom's councils of 2025, adds two more: Cumberland and Westmorland and Furness, which ISO 3166-2 has not coded yet. [docs/iso-codes.md](https://github.com/johnmorrisdotca/chizu/blob/main/docs/iso-codes.md) lists every one with the reason.

A region that is exactly one ISO subdivision takes kuni's names, so a map and a form name a place alike. The rest keep Natural Earth's names, and no two regions of one map share a name in either language. [docs/names.md](https://github.com/johnmorrisdotca/chizu/blob/main/docs/names.md) lists every name the map prints that is not kuni's, with the reason.

