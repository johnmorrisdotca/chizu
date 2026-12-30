/**
 * The world's best known volcanoes for Chizu's marks (`@johnmorrisdotca/chizu/volcanoes`), its own entry so that a page
 * that marks none never loads it: about 56 kB as data. Places, heights and names from Wikidata (CC0). Hand the list to
 * `drawChizu`'s `ports`.
 */

import type { ChizuPort } from "./ports.ts";
import data from "./ports-data/volcanoes.data.ts";

export type { ChizuPort } from "./ports.ts";

/**
 * The volcanoes that the most Wikipedias write of, best known first, each with its height (`elevation`) and a `tier`: 1
 * for the first 50, 2 to the 150th, 3 for the rest. Live, sleeping and dead ones alike; it is no list of what may erupt.
 *
 * @example
 * ```ts
 * import { VOLCANOES } from "@johnmorrisdotca/chizu/volcanoes";
 *
 * const fuji = VOLCANOES.find((volcano) => volcano.id === "mount-fuji")!;
 * console.log(fuji.name.ja, fuji.country, fuji.elevation);
 * // 富士山 JP 3777
 * ```
 */
export const VOLCANOES: readonly ChizuPort[] = data;

/**
 * The credit line for the volcanoes, in English and Japanese, to show where the volcanoes are shown.
 *
 * @example
 * ```ts
 * import { VOLCANOES_CREDIT } from "@johnmorrisdotca/chizu/volcanoes";
 *
 * console.log(VOLCANOES_CREDIT.en);
 * // Volcanoes: Wikidata (CC0).
 * ```
 */
export const VOLCANOES_CREDIT: { readonly en: string; readonly ja: string } = Object.freeze({
  en: "Volcanoes: Wikidata (CC0).",
  ja: "火山: Wikidata（CC0）。",
});
