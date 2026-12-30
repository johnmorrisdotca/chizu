/**
 * The world's best known and longest bridges for Chizu's marks (`@johnmorrisdotca/chizu/bridges`), its own entry so that
 * a page that marks none never loads it: about 22 kB as data. Places, spans, lengths and names from Wikidata (CC0). Hand
 * the list to `drawChizu`'s `ports`.
 */

import type { ChizuPort } from "./ports.ts";
import data from "./ports-data/bridges.data.ts";

export type { ChizuPort } from "./ports.ts";

/**
 * The bridges that the most Wikipedias write of, and those with a span of 700 m or a length of 10 km, best known first,
 * each with its longest `span` and whole `length` in metres where they are known, and a `tier`: 1 for the first 40, 2 to
 * the 90th, 3 for the rest.
 *
 * @example
 * ```ts
 * import { BRIDGES } from "@johnmorrisdotca/chizu/bridges";
 *
 * const golden = BRIDGES.find((bridge) => bridge.id === "golden-gate-bridge")!;
 * console.log(golden.name.ja, golden.country, golden.span);
 * // ゴールデンゲートブリッジ US 1280
 * ```
 */
export const BRIDGES: readonly ChizuPort[] = data;

/**
 * The credit line for the bridges, in English and Japanese, to show where the bridges are shown.
 *
 * @example
 * ```ts
 * import { BRIDGES_CREDIT } from "@johnmorrisdotca/chizu/bridges";
 *
 * console.log(BRIDGES_CREDIT.en);
 * // Bridges: Wikidata (CC0).
 * ```
 */
export const BRIDGES_CREDIT: { readonly en: string; readonly ja: string } = Object.freeze({
  en: "Bridges: Wikidata (CC0).",
  ja: "橋: Wikidata（CC0）。",
});
