/**
 * A kind of place, with its English and Japanese names and the words a search accepts for it.
 *
 * @example
 * ```ts
 * import { TAGS, type ChizuTag } from "@johnmorrisdotca/chizu/tags";
 *
 * const lake: ChizuTag | undefined = TAGS.find((tag) => tag.id === "lake");
 * console.log(lake?.ja);
 * // 湖
 * ```
 */
export type ChizuTag = {
  readonly id: string;
  readonly en: string;
  readonly ja: string;
  /** The Japanese name as it is read, in hiragana. */
  readonly reading: string;
  /** The broader kind this one belongs to. */
  readonly parent?: string;
  readonly search: {
    readonly en: readonly string[];
    readonly ja: readonly string[];
  };
};

/**
 * The kinds of place a map and its layers hold.
 *
 * @example
 * ```ts
 * import { type ChizuTag, TAGS } from "@johnmorrisdotca/chizu/tags";
 *
 * const tags: readonly ChizuTag[] = TAGS;
 * console.log(tags.filter((tag) => tag.parent === "water").map((tag) => tag.id));
 * // [ 'sea', 'bay', 'strait', 'inland-water' ]
 * ```
 */
export const TAGS = [
  {
    id: "country",
    en: "Country",
    ja: "国",
    reading: "くに",
    search: { en: ["countries", "nations"], ja: ["国家", "こっか"] },
  },
  {
    id: "territory",
    en: "Territory",
    ja: "領土",
    reading: "りょうど",
    search: { en: ["territories", "dependencies"], ja: ["海外領土", "かいがいりょうど", "属領", "ぞくりょう"] },
  },
  {
    id: "uninhabited-place",
    en: "Uninhabited place",
    ja: "人が住んでいない場所",
    reading: "ひとがすんでいないばしょ",
    search: { en: ["uninhabited places"], ja: ["無人の地域", "むじんのちいき"] },
  },
  {
    id: "subdivision",
    en: "Subdivision",
    ja: "行政区画",
    reading: "ぎょうせいくかく",
    search: { en: ["subdivisions", "administrative divisions"], ja: ["行政区分", "ぎょうせいくぶん"] },
  },
  {
    id: "region",
    en: "Region",
    ja: "地域",
    reading: "ちいき",
    search: { en: ["regions"], ja: ["地方", "ちほう"] },
  },
  {
    id: "state",
    en: "State",
    ja: "州",
    reading: "しゅう",
    parent: "subdivision",
    search: { en: ["states"], ja: ["連邦の州"] },
  },
  {
    id: "province",
    en: "Province",
    ja: "省",
    reading: "しょう",
    parent: "subdivision",
    search: { en: ["provinces"], ja: ["プロビンス"] },
  },
  {
    id: "prefecture",
    en: "Prefecture",
    ja: "県",
    reading: "けん",
    parent: "subdivision",
    search: { en: ["prefectures"], ja: ["都道府県", "とどうふけん"] },
  },
  {
    id: "district",
    en: "District",
    ja: "区",
    reading: "く",
    parent: "subdivision",
    search: { en: ["districts", "counties"], ja: ["郡", "行政区", "ぎょうせいく"] },
  },
  {
    id: "municipality",
    en: "Municipality",
    ja: "市町村",
    reading: "しちょうそん",
    parent: "subdivision",
    search: { en: ["municipalities", "communes"], ja: ["基礎自治体", "きそじちたい"] },
  },
  {
    id: "city",
    en: "City",
    ja: "都市",
    reading: "とし",
    search: { en: ["cities", "towns"], ja: ["街", "まち"] },
  },
  {
    id: "national-capital",
    en: "National capital",
    ja: "首都",
    reading: "しゅと",
    parent: "city",
    search: { en: ["capital", "capitals", "capital cities", "national capitals"], ja: ["国の首都"] },
  },
  {
    id: "regional-capital",
    en: "Regional capital",
    ja: "行政の中心地",
    reading: "ぎょうせいのちゅうしんち",
    parent: "city",
    search: {
      en: ["regional capitals", "seats of government"],
      ja: ["県庁所在地", "けんちょうしょざいち", "州都", "しゅうと"],
    },
  },
  {
    id: "airport",
    en: "Airport",
    ja: "空港",
    reading: "くうこう",
    search: { en: ["airports"], ja: ["飛行場", "ひこうじょう"] },
  },
  {
    id: "harbour",
    en: "Harbour",
    ja: "港",
    reading: "みなと",
    search: {
      en: ["harbours", "harbor", "harbors", "ports", "port cities", "port city", "seaports"],
      ja: ["港町", "みなとまち", "港湾", "こうわん"],
    },
  },
  {
    id: "volcano",
    en: "Volcano",
    ja: "火山",
    reading: "かざん",
    search: { en: ["volcanoes", "volcanos"], ja: ["活火山", "かっかざん"] },
  },
  {
    id: "bridge",
    en: "Bridge",
    ja: "橋",
    reading: "はし",
    search: { en: ["bridges"], ja: ["橋梁", "きょうりょう"] },
  },
  {
    id: "water",
    en: "Water",
    ja: "水域",
    reading: "すいいき",
    search: { en: ["waters", "bodies of water", "water bodies"], ja: ["水の地形"] },
  },
  {
    id: "sea",
    en: "Sea",
    ja: "海",
    reading: "うみ",
    parent: "water",
    search: { en: ["seas", "oceans", "ocean"], ja: ["海洋", "かいよう"] },
  },
  {
    id: "bay",
    en: "Bay or gulf",
    ja: "湾",
    reading: "わん",
    parent: "water",
    search: { en: ["bays", "gulfs", "bay", "gulf", "inlets"], ja: ["入り江", "いりえ"] },
  },
  {
    id: "strait",
    en: "Strait",
    ja: "海峡",
    reading: "かいきょう",
    parent: "water",
    search: { en: ["straits", "channels", "sea passages", "sea passage"], ja: ["瀬戸"] },
  },
  {
    id: "inland-water",
    en: "Inland water",
    ja: "内陸の水域",
    reading: "ないりくのすいいき",
    parent: "water",
    search: { en: ["inland waters", "fresh water"], ja: ["陸水", "りくすい"] },
  },
  {
    id: "lake",
    en: "Lake",
    ja: "湖",
    reading: "みずうみ",
    parent: "inland-water",
    search: { en: ["lakes", "reservoirs"], ja: ["貯水池", "ちょすいち"] },
  },
  {
    id: "river",
    en: "River",
    ja: "川",
    reading: "かわ",
    parent: "inland-water",
    search: { en: ["rivers"], ja: ["河川", "かせん"] },
  },
  {
    id: "landform",
    en: "Landform",
    ja: "地形",
    reading: "ちけい",
    search: { en: ["landforms", "terrain"], ja: ["陸の地形"] },
  },
  {
    id: "mountain",
    en: "Mountain",
    ja: "山",
    reading: "やま",
    parent: "landform",
    search: { en: ["mountains", "peaks", "mountain ranges"], ja: ["山脈", "さんみゃく", "峰", "みね"] },
  },
  {
    id: "desert",
    en: "Desert",
    ja: "砂漠",
    reading: "さばく",
    parent: "landform",
    search: { en: ["deserts"], ja: ["沙漠"] },
  },
  {
    id: "peninsula",
    en: "Peninsula or cape",
    ja: "半島と岬",
    reading: "はんとうとみさき",
    parent: "landform",
    search: { en: ["peninsulas", "peninsula", "capes", "cape"], ja: ["半島", "はんとう", "岬", "みさき"] },
  },
] as const satisfies readonly ChizuTag[];

/**
 * The ID of one of the kinds in `TAGS`.
 *
 * @example
 * ```ts
 * import type { ChizuTagId } from "@johnmorrisdotca/chizu/tags";
 *
 * const kind: ChizuTagId = "inland-water";
 * console.log(kind);
 * // inland-water
 * ```
 */
export type ChizuTagId = (typeof TAGS)[number]["id"];

/** The tags whose reading is also another everyday word (省 and 章 are both しょう), so a search by it would mislead. */
export const UNSEARCHED_READINGS: ReadonlySet<string> = new Set([
  "state",
  "province",
  "prefecture",
  "district",
  "city",
  "bay",
]);
