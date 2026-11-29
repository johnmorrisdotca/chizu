import { DIVISION_CONFIGS as COUNTRY_DIVISIONS } from "./data-config/divisions.mjs";
import { GB_2025 } from "./data-config/ons.mjs";

export { DISPUTED_REGIONS } from "./data-config/disputed.mjs";
export { ISO_JOIN } from "./data-config/iso-join.mjs";
export { AMAMI, JAPAN_GROUPING, JAPAN_OUTLYING, REGION_GROUPS } from "./data-config/japan.mjs";
export {
  CONTINENT_NAMES,
  CONTINENT_OVERRIDES,
  DISPLAY_NAMES,
  GEO_SHORT_NAMES_JA,
  GROUP_READINGS,
  KANJI_READINGS,
  KUNI_NAMES_KEPT_FROM_NATURAL_EARTH,
  NAME_FIXES,
  NAMED_AS_COUNTY_WITH_PART,
  SHORT_ENGLISH_NOT_FOR_MAPS,
  SHORT_NAME_READINGS,
  SHORT_NAMES_NOT_EVERYDAY,
  SHORT_NAMES_NOT_FROM_NATURAL_EARTH,
  TERRITORY_PARTS,
  TYPE_FIXES,
} from "./data-config/names.mjs";
export { CHIZU_ONS_SOURCE, GB_2025, ONS, ONS_ISO, ONS_TYPES } from "./data-config/ons.mjs";
export { CUT_OUTLINES } from "./data-config/outlines.mjs";
export { VIEW_FILES, VIEWS } from "./data-config/views.mjs";
export { JOINED, SPLIT } from "./data-config/world1990.mjs";

/** Every map of regions: each country's, and the United Kingdom's councils of 2025 (`gb-2025`) beside its own. */
export const DIVISION_CONFIGS = [...COUNTRY_DIVISIONS, GB_2025];

/** Where Natural Earth is read from: a release tag of its own repository, and the file's SHA-256 at that tag. */
export const NATURAL_EARTH = {
  version: "5.1.2",
  tag: "v5.1.2",
  repository: "https://github.com/nvkelso/natural-earth-vector",
  raw: "https://raw.githubusercontent.com/nvkelso/natural-earth-vector/v5.1.2/geojson",
  /** The day these files were fetched, written here rather than read from a clock so that the data is made the same each time. */
  retrieved: "2026-10-01",
  files: {
    "ne_110m_admin_0_countries.geojson": "6866c877d39cba9c357620878839b336d569f8c662d3cfab4cb1dbe2d39c977f",
    "ne_10m_admin_0_countries.geojson": "239eec57ac17f100a11e2536cffc56752c318b50ae765b0918ff7aab4ce8f255",
    "ne_50m_admin_0_countries.geojson": "3e458fc036ad0a66411f2c1e6cac49c5d7bfb81cb1123bc513b22511a2b7fdeb",
    "ne_10m_admin_1_states_provinces.geojson": "22d0e3ad85eb3e27f17cabf8ba2d50e554fbc27a87796ff891d958185da62fb5",
    "ne_10m_geography_marine_polys.geojson": "53f865e8ffa966cdd402145c82c5cd14ee7ce974cd0eb9a3f59f03a4cfd2d66c",
    "ne_10m_lakes.geojson": "2d036f53dedec578001c5c30c2959ee7d4eebc1306900fa4367c49929ec8f2d9",
    "ne_10m_rivers_lake_centerlines.geojson": "bb854a900ecbd3b408df46d5e16e3e0f974ba55993f9d8b5c26e855273c0905a",
    "ne_10m_geography_regions_polys.geojson": "b7b26e50ea917d3696aec87f932def2bf5f890f5770e441d59c162c6f4c92a77",
    "ne_10m_geography_regions_elevation_points.geojson":
      "f98a16867867146ec4146d6d4b18c823eeedb2825947de666116cf9a4e3f43cb",
    "ne_50m_admin_0_map_units.geojson": "b8d421aca6e9e08e8cdf09cc26af111cc3e0deba4fe915611d58ade71e8a4db0",
    "ne_10m_admin_0_map_units.geojson": "57da82be755f4afccd8f3b14251bb2752f5df1395f47d2d86f817470c4a48862",
  },
};

/*
 * Left off every map. Antarctica is a continent and not a country (drawn whole it is a band the width of the
 * map); the French Southern Lands are uninhabited islands off it; Northern Cyprus and Somaliland are not on
 * the maps a school uses.
 */
export const EXCLUDED = new Set(["AQ", "TF", "CYN", "SOL"]);

/*
 * Natural Earth draws Somaliland (`SOL`) and Northern Cyprus (`CYN`) as countries of their own at 1:50m and 1:10m, and
 * leaves a hole in Somalia and in Cyprus where they are. They are left off every map (EXCLUDED), so each is joined to the
 * country the UN counts it in, along their shared border, wherever the two are drawn apart (the 1:110m file draws them
 * whole already). Their own outlines stay in the files in longitude and latitude, as features of their own.
 */
export const JOINED_OUTLINES = { SO: ["SOL"], CY: ["CYN", "CNM"] };

/*
 * KUNI: WHO A PLACE IS. The names, readings, continents and ISO codes of the countries and their subdivisions are
 * read from kuni 国 (@johnmorrisdotca/kuni, MIT, its names from Unicode CLDR and Wikidata) at build time, so that the
 * two packages never disagree about a name. It is a development dependency of this script only, pinned to one
 * version: the package itself imports nothing of kuni's, and a newer kuni changes chizu's names only when this pin
 * and the data are moved together.
 */
export const KUNI = { package: "@johnmorrisdotca/kuni", version: "1.17.2" };

/**
 * How far the longitude-and-latitude files (`divisions-geo/<code>`, `world-geo-detail`) are simplified: the most, in
 * kilometres, a simplified line may lie from the Natural Earth line it came from (on top of the 0.01 degree grid the
 * points are rounded to, about 0.8 km at the most). Chosen from the size each costs: all 33 countries' regions under
 * 1.1 MB gzipped with no country over 200 kB, the world under 0.45 MB.
 */
export const GEO_TOLERANCE_KM = { divisions: 0.7, world: 0.3 };
