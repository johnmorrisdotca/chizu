/**
 * Where the Earth's plates meet (`@johnmorrisdotca/chizu/plates`), its own entry so that a page that draws none never
 * loads it: about 110 kB as data. PB2002 by Peter Bird (2003), as GeoJSON by Hugo Ahlenius, Nordpil, under the Open Data
 * Commons Attribution License 1.0: show `PLATES_CREDIT` where the lines are shown.
 */

import { edges, names } from "./ports-data/plates.data.ts";

/**
 * The edge two plates share: its lines as longitude and latitude in degrees, and which of the two goes under the other.
 *
 * @example
 * ```ts
 * import type { ChizuPlateEdge } from "@johnmorrisdotca/chizu/plates";
 *
 * const edge: ChizuPlateEdge = { id: "nz-sa-nz", plates: ["NZ", "SA"], under: "NZ", lines: [[[-75.1, -45.9], [-75.2, -44.6]]] };
 * console.log(edge.under);
 * // NZ
 * ```
 */
export type ChizuPlateEdge = {
  /** The two plates in lower case, and the one going under where one does (`nz-sa-nz`). */
  readonly id: string;
  /** The two plates' codes, keys of `PLATE_NAMES`. */
  readonly plates: readonly [string, string];
  /** The plate that goes under the other (a subduction zone); absent where the two part or slide past each other. */
  readonly under?: string;
  /** Its lines, each point `[longitude, latitude]`, as in GeoJSON. */
  readonly lines: readonly (readonly (readonly [longitude: number, latitude: number])[])[];
};

/**
 * The edges of the Earth's 52 plates, one record for each two plates that meet, and one more where along part of their
 * edge a plate goes under.
 *
 * @example
 * ```ts
 * import WORLD from "@johnmorrisdotca/chizu/world";
 * import type { ChizuOverlay } from "@johnmorrisdotca/chizu";
 * import { drawChizu } from "@johnmorrisdotca/chizu/draw";
 * import { PLATE_EDGES } from "@johnmorrisdotca/chizu/plates";
 *
 * const overlays: ChizuOverlay[] = PLATE_EDGES.flatMap((edge) =>
 *   edge.lines.map((line) => ({ kind: "line", color: "#c4472b", points: line.map(([lon, lat]) => [lat, lon] as const) })),
 * );
 * console.log(drawChizu(WORLD, { overlays }).includes("cz-overlay-line"));
 * // true
 * ```
 */
export const PLATE_EDGES: readonly ChizuPlateEdge[] = edges;

/**
 * The plates' names in English and Japanese, by the codes `PLATE_EDGES` uses.
 *
 * @example
 * ```ts
 * import { PLATE_NAMES } from "@johnmorrisdotca/chizu/plates";
 *
 * console.log(PLATE_NAMES.PA?.en, PLATE_NAMES.PA?.ja);
 * // Pacific Plate 太平洋プレート
 * ```
 */
export const PLATE_NAMES: Readonly<Record<string, { readonly en: string; readonly ja: string }>> = names;

/**
 * The credit the plate edges' licence asks for, in English and Japanese, to show where the lines are shown.
 *
 * @example
 * ```ts
 * import { PLATES_CREDIT } from "@johnmorrisdotca/chizu/plates";
 *
 * console.log(PLATES_CREDIT.en);
 * // Plate edges: Peter Bird (PB2002), as GeoJSON by Hugo Ahlenius, Nordpil (ODC-By 1.0).
 * ```
 */
export const PLATES_CREDIT: { readonly en: string; readonly ja: string } = Object.freeze({
  en: "Plate edges: Peter Bird (PB2002), as GeoJSON by Hugo Ahlenius, Nordpil (ODC-By 1.0).",
  ja: "プレートの境界: Peter Bird（PB2002）、GeoJSON 版の作成: Hugo Ahlenius, Nordpil（ODC-By 1.0）。",
});
