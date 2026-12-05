import { VIETNAM_2025 } from "./vietnam.mjs";

/*
 * How the three places Natural Earth draws that kuni does not have (they have no ISO 3166 code) are read, in
 * hiragana: every other country's names and reading are kuni's. Hand-written, for review by a native reader.
 */
export const KANJI_READINGS = {
  "アシュモア・カルティエ諸島": "あしゅもあかるてぃえしょとう",
  オーストラリア領インド洋地域: "おーすとらりありょういんどようちいき",
  シアチェン氷河: "しあちぇんひょうが",
};

/*
 * The places Natural Earth draws as countries that are not: leftover polygons with no ISO 3166-1 code, each a part of
 * a territory some other country holds or a disputed area. They are drawn as before, each alone, but no quiz asks about
 * them or offers them, and the continents do not list them (`kind: "territory-part"`). It is the same three places kuni
 * does not have (the build stops if it is not); Kosovo (XK) has the user-assigned code XK, which kuni has, and stays a country.
 */
export const TERRITORY_PARTS = {
  ATC: "Ashmore and Cartier Islands, an external territory of Australia, drawn by Natural Earth as a country; it has no ISO 3166-1 code of its own",
  IOA: "Natural Earth's polygon for Australia's Indian Ocean Territories (drawn on Christmas Island, which ISO 3166-1 codes as CX, with the Cocos Islands, CC); the polygon itself has no ISO 3166-1 code",
  KAS: "the Siachen Glacier, a disputed area between India and Pakistan that no country is coded for in ISO 3166-1",
};

/** kuni's continents, by the English names chizu's `group` has always used. */
export const CONTINENT_NAMES = {
  AF: "Africa",
  AN: "Antarctica",
  AS: "Asia",
  EU: "Europe",
  NA: "North America",
  OC: "Oceania",
  SA: "South America",
};

/*
 * How the short Japanese names kuni gives in kanji are read, where kuni's reading is of the long name (香港 for
 * 中華人民共和国香港特別行政区). A katakana name is its own reading.
 */
/*
 * kuni's short Japanese names that are not the everyday name chizu's `nameShortJa` means: CLDR's short form for the
 * United Kingdom is 英国, the written abbreviation, where a Japanese reader says イギリス, which is kuni's name.
 */
export const SHORT_NAMES_NOT_EVERYDAY = new Set(["GB"]);

/*
 * The short Japanese name of a place in the longitude-and-latitude world that neither kuni nor Natural Earth shortens:
 * written for this package. 北キプロス is what Japanese pages call Northern Cyprus, for 北キプロス・トルコ共和国.
 */
export const GEO_SHORT_NAMES_JA = { CYN: "北キプロス" };

/*
 * Where a country has no everyday short name in kuni, the longitude-and-latitude world uses Natural Earth's `NAME_JA`
 * when that is shorter than kuni's name. Not for these: Natural Earth's is a different spelling, not a shorter name
 * (セントクリストファー・ネイビス for kuni's セントクリストファー・ネーヴィス).
 */
export const SHORT_NAMES_NOT_FROM_NATURAL_EARTH = new Set(["KN"]);

/*
 * THE NAME A MAP PRINTS. A country is printed with kuni's short English name where kuni has one (Bosnia, Hong Kong,
 * Myanmar, Palestine), but for these two, whose short forms are abbreviations rather than names a map prints.
 */
export const SHORT_ENGLISH_NOT_FOR_MAPS = {
  US: "kuni's short form is “US”, an abbreviation; the map prints United States",
  GB: "kuni's short form is “UK”, an abbreviation; the map prints United Kingdom",
};

/*
 * Names kuni writes for a list rather than a map, with no short form to use instead: the name the map prints (`name`,
 * and `nameShortJa` with its `reading`), and why. Empty since kuni 1.1.0, which gives DR Congo, Congo, ミャンマー and
 * ココス諸島 as short names; kept for the next such name, which goes to kuni once it is written here.
 */
export const DISPLAY_NAMES = {};

/*
 * CONTINENTS kuni places where UN M49 does not. Empty since kuni 1.1.0, which follows M49 (Russia in Europe, Cyprus and
 * Timor-Leste in Asia); kept for the next disagreement, with its reason.
 */
export const CONTINENT_OVERRIDES = {};

/** How the names of continents and subregions that kuni writes with kanji are read. */
export const GROUP_READINGS = {
  南極: "なんきょく",
  南アメリカ: "みなみあめりか",
  北アメリカ: "きたあめりか",
  北部アメリカ: "ほくぶあめりか",
  西アフリカ: "にしあふりか",
  東アフリカ: "ひがしあふりか",
  北アフリカ: "きたあふりか",
  中部アフリカ: "ちゅうぶあふりか",
  南部アフリカ: "なんぶあふりか",
  中央アメリカ: "ちゅうおうあめりか",
  東アジア: "ひがしあじあ",
  南アジア: "みなみあじあ",
  東南アジア: "とうなんあじあ",
  中央アジア: "ちゅうおうあじあ",
  西アジア: "にしあじあ",
  南ヨーロッパ: "みなみよーろっぱ",
  東ヨーロッパ: "ひがしよーろっぱ",
  北ヨーロッパ: "きたよーろっぱ",
  西ヨーロッパ: "にしよーろっぱ",
};

export const SHORT_NAME_READINGS = {
  香港: "ほんこん",
  コンゴ民主共和国: "こんごみんしゅきょうわこく",
  コンゴ共和国: "こんごきょうわこく",
  ココス諸島: "ここすしょとう",
};

/*
 * NAMES FROM KUNI. A region that is exactly one ISO subdivision takes its names from kuni, so a map and a form
 * name a place alike. Where kuni's name is wrong or tells two places apart worse than Natural Earth's, Natural Earth's
 * is kept here (`en`, `ja`: which of the two), with the reason. Empty from kuni 1.1.0, which corrected the twelve
 * chizu 1.1.0 kept (Peterborough, Marlborough, Chiayi, Bogotá, Davao de Oro, five Russian republics and Cần Thơ);
 * India's four below are kuni's macron spellings, until kuni writes them without.
 */
const MACRONS =
  "kuni 1.6.0 writes its English name with macrons; Natural Earth's plain spelling is kept until kuni's is macron-free";
export const KUNI_NAMES_KEPT_FROM_NATURAL_EARTH = {
  "IN-CG": { en: true, why: `Chhattisgarh: ${MACRONS}` },
  "IN-TS": { en: true, why: `Telangana: ${MACRONS}` },
  "IN-UK": { en: true, why: `Uttarakhand: ${MACRONS}` },
  "IN-DH": { en: true, why: `Dadra and Nagar Haveli and Daman and Diu: ${MACRONS}` },
};

/*
 * NAMES WRITTEN HERE, where two regions of one map would otherwise share a name (a quiz cannot ask for “Cork” when
 * there are two) or where the region is not the ISO subdivision kuni names. Keyed like ISO_JOIN.
 */
export const NAME_FIXES = {
  // Drawn, so the coast has no hole, but not named: no quiz asks about it and no list shows it (`unnamed`).
  "RU:X01~": { name: "Unnamed piece of the Yamal coast", unnamed: true },
  // County Dublin's four councils and the county councils that share a code with a city: kuni names Ireland's counties 州.
  "IE:D": { name: "Dublin City", nameJa: "ダブリン市" },
  "IE:D_3": { nameJa: "フィンガル" },
  "IE:CO": { nameJa: "コーク州" },
  "IE:G": { nameJa: "ゴールウェイ州" },
  "IE:LK": { nameJa: "リムリック州" },
  "IE:WD": { nameJa: "ウォーターフォード州" },
  "IE:CO_2": { name: "Cork City", nameJa: "コーク市" },
  "IE:G_2": { name: "Galway City", nameJa: "ゴールウェイ市" },
  "IE:LK_2": { name: "Limerick City", nameJa: "リムリック市" },
  "IE:WD_2": { name: "Waterford City", nameJa: "ウォーターフォード市" },
  "IE:TA": { name: "North Tipperary", nameJa: "ノース・ティペラリー" },
  "IE:TA_2": { name: "South Tipperary", nameJa: "サウス・ティペラリー" },
  "PH:SUN": { name: "Surigao del Norte", nameJa: "北スリガオ州" },
  // Japanese forms of the names in the 2020 Northamptonshire and 2022 Cumbria Orders (see docs/names.md).
  "GB-2025:E06000063": { nameJa: "カンバーランド" },
  "GB-2025:E06000064": { nameJa: "ウェストモーランド・アンド・ファーネス" },
  "GB-2025:NNH": { nameJa: "ノース・ノーサンプトンシャー" },
  "GB-2025:WNH": { nameJa: "ウェスト・ノーサンプトンシャー" },
  // Vietnam's merged provinces and cities of 2025, named as the province whose name each kept (vietnam.mjs).
  ...Object.fromEntries(VIETNAM_2025.merged.map(({ code, name, nameJa }) => [`VN-2025:${code}`, { name, nameJa }])),
  // A city since 2025-01-01 (Resolution 175/2024/QH15), made of the whole of Thừa Thiên–Huế province.
  "VN-2025:26": { name: "Huế" },
};

/*
 * COUNTIES NAMED AS THE COUNTY THEY LIE IN. Natural Earth 5.1.2 draws Norway's counties as they were before 2020, and
 * four of the 2024 counties (Innlandet, Agder, Vestland, Trøndelag) are two of those shapes each, which carry the
 * county's ISO code (ISO_JOIN) and so would keep their old names. Each of these is named as the county, from kuni, with
 * the old part in brackets ("Innlandet (Hedmark)"): two regions of a map must not share a name, a quiz cannot ask
 * for "Innlandet" twice, and the brackets say which shape is which. The shapes are Natural Earth's and unchanged.
 * Keyed like ISO_JOIN.
 */
const NO_2020 = "a county before Norway's 2020 reform, joined into a larger county; drawn as Natural Earth draws it";
export const NAMED_AS_COUNTY_WITH_PART = Object.fromEntries(
  ["04", "05", "09", "10", "12", "14", "16", "17"].map((code) => [`NO:${code}`, { why: NO_2020 }]),
);

/*
 * THE KIND OF A REGION, where Natural Earth's `type_en` is wrong or empty. Keyed like ISO_JOIN. In Natural Earth 5.1.2
 * India's Himachal Pradesh is a "Union Territory" and Gujarat has no type; both are states. Norway's Bouvet Island has none.
 */
export const TYPE_FIXES = {
  "IN:HP": "state",
  "IN:GJ": "state",
  // Svalbard and Bouvet Island are drawn on Norway's map but are not counties: kuni's type for Svalbard is territory, and Bouvet has none.
  "NO:21": "territory",
  "NO:X01~": "territory",
};
