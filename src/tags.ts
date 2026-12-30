import { featureKindName } from "./strings.ts";
import { type ChizuTag, type ChizuTagId, TAGS, UNSEARCHED_READINGS } from "./tag-vocabulary.ts";
import type { ChizuFeatureGroup, ChizuFeatureKind } from "./types.ts";

/** The codes that are not countries of their own, as kuni has their status; a test holds the list to kuni's. */
const TERRITORIES = new Set(
  "AI AS AW AX BL BM BQ BV CC CK CW CX EH FK FO GF GG GI GL GP GS GU HK HM IM IO JE KY MF MO MP MQ MS NC NF NU PF PM PN PR RE SH SJ SX TC TF TK UM VG VI WF YT ATC IOA KAS".split(
    " ",
  ),
);
/** Uninhabited, as kuni has it: Antarctica, which is no territory, and Bouvet, Heard and South Georgia, which are. */
const UNINHABITED = new Set(["AQ", "BV", "GS", "HM"]);

const FEATURE_TAGS: Readonly<Record<ChizuFeatureKind, readonly ChizuTagId[]>> = {
  ocean: ["sea"],
  sea: ["sea"],
  gulf: ["bay"],
  bay: ["bay"],
  sound: ["bay"],
  fjord: ["bay"],
  inlet: ["bay"],
  strait: ["strait"],
  channel: ["strait"],
  lagoon: ["water"],
  reef: ["water"],
  lake: ["lake"],
  reservoir: ["lake"],
  river: ["river"],
  desert: ["desert"],
  range: ["mountain"],
  peak: ["mountain"],
  foothills: ["mountain"],
  peninsula: ["peninsula"],
  cape: ["peninsula"],
  plateau: ["landform"],
  plain: ["landform"],
  basin: ["landform"],
  delta: ["landform"],
  valley: ["landform"],
  wetland: ["landform"],
  tundra: ["landform"],
  isthmus: ["landform"],
  depression: ["landform"],
  lowland: ["landform"],
  gorge: ["landform"],
  capital: ["national-capital"],
  seat: ["regional-capital"],
};
const FEATURE_GROUPS: ReadonlySet<string> = new Set<ChizuFeatureGroup>([
  "marine",
  "landforms",
  "lakes",
  "rivers",
  "peaks",
  "capitals",
]);

/** Natural Earth's own word for a subdivision, as a kind of place; any other word is a subdivision and no more. */
const TYPE_TAGS: Readonly<Record<string, ChizuTagId>> = {
  province: "province",
  "autonomous province": "province",
  voivodeship: "province",
  state: "state",
  prefecture: "prefecture",
  "urban prefecture": "prefecture",
  metropolis: "prefecture",
  circuit: "prefecture",
  region: "region",
  "autonomous region": "region",
  "autonomous community": "region",
  district: "district",
  "metropolitan district": "district",
  "unitary district": "district",
  "unitary district (city)": "district",
  "london borough": "district",
  "london borough (city)": "district",
  "london borough (royal)": "district",
  "council area": "district",
  county: "district",
  "administrative county": "district",
  "unitary single-tier county": "district",
  municipality: "municipality",
  "special municipality": "municipality",
  "unitary authority": "municipality",
  "unitary authority (wales)": "municipality",
  city: "city",
  "autonomous city": "city",
  "provincial city": "city",
  "metropolitan city": "city",
  "capital metropolitan city": "city",
  territory: "territory",
  "union territory": "territory",
  "federal territory": "territory",
  "national territory": "province",
};

/**
 * What can be given to `placeTags` and searched by `findPlaces`: a feature of a layer, an airport, harbour, volcano or bridge, a country,
 * a region of a map or a city, as this package gives them.
 *
 * @example
 * ```ts
 * import { placeTags, type ChizuTaggable } from "@johnmorrisdotca/chizu/tags";
 *
 * const harbour: ChizuTaggable = { kind: "harbour", name: { en: "Yokohama" } };
 * console.log(placeTags(harbour));
 * // [ 'harbour' ]
 * ```
 */
export type ChizuTaggable = {
  readonly kind?: string;
  readonly group?: string;
  readonly type?: string;
  readonly code?: string;
  readonly iso?: string;
  readonly iso3?: string;
  readonly capital?: string | null;
  readonly lat?: number;
  readonly name: string | { readonly en: string; readonly ja?: string; readonly jaShort?: string };
  readonly nameJa?: string;
  readonly nameShortJa?: string;
  readonly reading?: string;
};

/** Regions Natural Earth's word misleads on, by the start of their ISO code and that word, with the word that is right. */
const TYPE_FIXES: readonly (readonly [string, string, string])[] = [
  ["ES-", "autonomous community", "province"],
  ["KR-46", "metropolitan city", "province"],
  ["KR-47", "metropolitan city", "province"],
  ["RU-", "territory", ""],
  ["VN-", "region", "province"],
];

const ALL: readonly ChizuTag[] = TAGS;
const PARENTS = new Map(ALL.flatMap((tag) => (tag.parent === undefined ? [] : [[tag.id, tag.parent] as const])));

function countryTags(code: string): ChizuTagId[] {
  const tags: ChizuTagId[] = [];
  if (TERRITORIES.has(code)) tags.push("territory");
  else if (code !== "AQ") tags.push("country");
  if (UNINHABITED.has(code)) tags.push("uninhabited-place");
  return tags;
}

function ownTags(place: ChizuTaggable): readonly ChizuTagId[] {
  if (place.group !== undefined && FEATURE_GROUPS.has(place.group))
    return FEATURE_TAGS[place.kind as ChizuFeatureKind] ?? [];
  if (place.kind === "airport" || place.kind === "harbour" || place.kind === "volcano" || place.kind === "bridge")
    return [place.kind];
  if (place.lat !== undefined) {
    if (place.capital === "national") return ["national-capital"];
    return place.capital === "subdivision" ? ["regional-capital"] : ["city"];
  }
  if (place.kind === "country" || place.kind === "territory-part") return countryTags(place.code ?? "");
  // A region of the world map or of a country's own outline is the country; any other region is a part of one.
  if (place.iso3 !== undefined && place.iso === undefined && place.type === undefined)
    return countryTags(place.code ?? "");
  const tags: ChizuTagId[] = ["subdivision"];
  const fix = TYPE_FIXES.find(([iso, type]) => place.type === type && place.iso?.startsWith(iso));
  for (const word of (fix?.[2] ?? place.type)?.split("|") ?? []) {
    const tag = TYPE_TAGS[word];
    if (tag !== undefined) tags.push(tag);
  }
  return tags;
}

/**
 * The kinds of a place, broader kinds included.
 *
 * @example
 * ```ts
 * import { loadFeatures } from "@johnmorrisdotca/chizu/load";
 * import { placeTags } from "@johnmorrisdotca/chizu/tags";
 *
 * const japan = (await loadFeatures("divisions-jp"))!;
 * console.log(placeTags(japan.features.find((one) => one.name === "Lake Biwa")!));
 * // [ 'inland-water', 'lake', 'water' ]
 * ```
 *
 * @param place - A feature, airport, harbour, volcano, bridge, country, map region or city from this package.
 * @returns Its tag IDs, sorted.
 */
export function placeTags(place: ChizuTaggable): ChizuTagId[] {
  const all = new Set<string>();
  for (const id of ownTags(place))
    for (let one: string | undefined = id; one !== undefined; one = PARENTS.get(one as never)) all.add(one);
  return [...all].sort() as ChizuTagId[];
}

const fold = (text: string) =>
  text
    .normalize("NFKD")
    .replace(/(?<![぀-ヿ])\p{M}/gu, "")
    .normalize("NFKC")
    .toLowerCase()
    .replace(/[ァ-ヶ]/gu, (kana) => String.fromCharCode(kana.charCodeAt(0) - 0x60))
    .replace(/[\s・･'’.,()（）-]+/gu, " ")
    .trim();

const TAG_TERMS = new Map<string, ChizuTagId[]>();
for (const tag of TAGS) {
  const reading = UNSEARCHED_READINGS.has(tag.id) ? [] : [tag.reading];
  for (const term of new Set([tag.id, tag.en, tag.ja, ...reading, ...tag.search.en, ...tag.search.ja].map(fold)))
    TAG_TERMS.set(term, [...(TAG_TERMS.get(term) ?? []), tag.id]);
}

/** The words a feature's own kind goes by, as the map prints them: `Plateau` and 高原. */
const kindWords = (place: ChizuTaggable): string[] =>
  place.group !== undefined && FEATURE_GROUPS.has(place.group)
    ? (["en", "ja"] as const).map((language) => fold(featureKindName(place.kind as ChizuFeatureKind, language)))
    : [];

function rankOf(place: ChizuTaggable, query: string, named: readonly ChizuTagId[]): number | undefined {
  if (query === "") return 0;
  if ([place.code, place.iso].some((code) => code !== undefined && fold(code) === query)) return 0;
  const name = typeof place.name === "string" ? { en: place.name } : place.name;
  const names = [name.en, name.ja, name.jaShort, place.nameJa, place.nameShortJa, place.reading].flatMap((one) =>
    one ? [fold(one)] : [],
  );
  if (names.includes(query)) return 1;
  // A word start in a name with spaces, or the start of a Japanese name; one letter matches nothing.
  if (query.length > 1 && names.some((one) => ` ${one}`.includes(` ${query}`))) return 2;
  if (kindWords(place).includes(query)) return 3;
  return named.length > 0 && placeTags(place).some((tag) => named.includes(tag)) ? 3 : undefined;
}

/**
 * Filters for `findPlaces`.
 *
 * @example
 * ```ts
 * import type { FindPlacesOptions } from "@johnmorrisdotca/chizu/tags";
 *
 * const options: FindPlacesOptions = { tag: ["lake", "river"] };
 * console.log(options.tag?.length);
 * // 2
 * ```
 */
export type FindPlacesOptions = {
  /** Keep places of any of these kinds. An empty list leaves the filter open. */
  readonly tag?: ChizuTagId | readonly ChizuTagId[];
};

/**
 * The places of a list that a code, a name or a kind in English or Japanese finds: codes first, then whole names, then
 * names that have a word beginning so, then places of the kind the whole text names. It reads only the list it is given,
 * so a layer is loaded when the page asks for it.
 *
 * @example
 * ```ts
 * import { loadFeatures } from "@johnmorrisdotca/chizu/load";
 * import { findPlaces } from "@johnmorrisdotca/chizu/tags";
 *
 * const japan = (await loadFeatures("divisions-jp"))!;
 * console.log(findPlaces(japan.features, "inland waters").map((one) => one.name).join(", "));
 * // Lake Biwa, Ishikari River, Tone River, Mogami River
 * ```
 *
 * @param places - Features, airports, harbours, volcanoes, bridges, countries, map regions or cities.
 * @param text - What to look for. An empty text keeps every place that passes the filter.
 * @param options - Kinds to keep.
 * @returns The matching places, best first, in the order given within a rank.
 */
export function findPlaces<Place extends ChizuTaggable>(
  places: readonly Place[],
  text = "",
  options: FindPlacesOptions = {},
): Place[] {
  const asked = typeof options.tag === "string" ? [options.tag] : (options.tag ?? []);
  const query = fold(text);
  if (query === "" && text.trim() !== "") return [];
  const named = TAG_TERMS.get(query) ?? [];
  const found: { place: Place; rank: number }[] = [];
  for (const place of places) {
    if (asked.length > 0 && !placeTags(place).some((tag) => asked.includes(tag))) continue;
    const rank = rankOf(place, query, named);
    if (rank !== undefined) found.push({ place, rank });
  }
  return found.sort((a, b) => a.rank - b.rank).map(({ place }) => place);
}
