import { country } from "@johnmorrisdotca/kuni";
import { loadCities } from "@johnmorrisdotca/kuni/cities";
import { beforeAll, describe, expect, it } from "vitest";
import { AIRPORTS } from "./airports-entry.ts";
import { BRIDGES } from "./bridges-entry.ts";
import { CHIZU_COUNTRIES } from "./data/countries.data.ts";
import WORLD from "./data/world.data.ts";
import { HARBOURS } from "./harbours-entry.ts";
import {
  COUNTRY_CODES,
  DIVISIONS_CODES,
  FEATURE_MAPS,
  loadCountry,
  loadDivisions,
  loadFeatures,
} from "./load-entry.ts";
import { type ChizuTag, type ChizuTaggable, findPlaces, placeTags, TAGS } from "./tags-entry.ts";
import type { ChizuFeature, ChizuRegion } from "./types.ts";
import { VOLCANOES } from "./volcanoes-entry.ts";

const tags: readonly ChizuTag[] = TAGS;
const byId = new Map(tags.map((tag) => [tag.id, tag]));

const features: ChizuFeature[] = [];
const regions: ChizuRegion[] = [];
let cities: readonly ChizuTaggable[] = [];

beforeAll(async () => {
  for (const map of FEATURE_MAPS) features.push(...(await loadFeatures(map))!.features);
  for (const code of COUNTRY_CODES) regions.push(...(await loadCountry(code))!.regions);
  for (const code of DIVISIONS_CODES) regions.push(...(await loadDivisions(code))!.regions);
  cities = (await loadCities("capitals", "1m")).cities;
}, 60_000);

const everything = (): ChizuTaggable[] => [
  ...features,
  ...regions,
  ...WORLD.regions,
  ...CHIZU_COUNTRIES,
  ...AIRPORTS,
  ...HARBOURS,
  ...VOLCANOES,
  ...BRIDGES,
  ...cities,
];

describe("the kinds of place", () => {
  it("names every kind in English and Japanese, with a reading, search words and a parent that exists", () => {
    expect(byId.size).toBe(tags.length);
    for (const tag of tags) {
      expect(tag.id).toMatch(/^[a-z]+(?:-[a-z]+)*$/);
      expect(tag.reading, tag.id).toMatch(/^[ぁ-ゖー]+$/);
      for (const words of [[tag.en], [tag.ja], tag.search.en, tag.search.ja]) {
        expect(words.length, tag.id).toBeGreaterThan(0);
        expect(words.every((word) => word.trim() !== "")).toBe(true);
      }
      const seen = new Set([tag.id]);
      for (let parent = tag.parent; parent !== undefined; parent = byId.get(parent)?.parent) {
        expect(byId.has(parent), parent).toBe(true);
        expect(seen.has(parent), parent).toBe(false);
        seen.add(parent);
      }
    }
  });

  it("gives every place in every map and layer a kind, and uses every kind", () => {
    const used = new Set<string>();
    for (const place of everything()) {
      const held = placeTags(place);
      if (held.length === 0) throw new Error(`No kind: ${JSON.stringify(place).slice(0, 120)}`);
      for (const id of held) used.add(id);
    }
    expect([...used].sort()).toEqual([...byId.keys()].sort());
  });

  it("calls a country a territory exactly where kuni does", () => {
    for (const one of CHIZU_COUNTRIES) {
      const known = country(one.code);
      const territory = !known
        ? one.kind === "territory-part"
        : known.status === "territory" ||
          known.status === "special-region" ||
          "sovereign" in known ||
          one.code === "EH";
      expect(placeTags(one).includes("territory"), one.code).toBe(territory);
      expect(placeTags(one).includes("uninhabited-place"), one.code).toBe(known?.status === "uninhabited");
    }
  });

  it("puts right the regions whose Natural Earth word misleads", () => {
    const held = (iso: string) => placeTags(regions.find((one) => one.iso === iso)!);
    for (const iso of ["ES-A", "KR-46", "KR-47", "AR-V", "VN-23"]) expect(held(iso), iso).toContain("province");
    expect(held("KR-46")).not.toContain("city");
    expect(held("RU-KDA")).toEqual(["subdivision"]);
    expect(held("CA-NU")).toContain("territory");
  });

  it("finds inland waters, port cities and sea passages as sets", () => {
    const inland = findPlaces(features, "inland waters");
    expect(inland.length).toBeGreaterThan(900);
    expect(new Set(inland.map((one) => one.group))).toEqual(new Set(["lakes", "rivers"]));
    expect(findPlaces(HARBOURS, "port cities")).toHaveLength(HARBOURS.length);
    expect(findPlaces(VOLCANOES, "火山")).toHaveLength(VOLCANOES.length);
    expect(findPlaces(BRIDGES, "bridges")).toHaveLength(BRIDGES.length);
    expect(findPlaces(AIRPORTS, "port cities")).toEqual([]);
    expect(new Set(findPlaces(features, "sea passages").map((one) => one.kind))).toEqual(
      new Set(["strait", "channel"]),
    );
    expect(findPlaces(features, "海峡").length).toBeGreaterThan(0);
    expect(findPlaces(features, "ミズウミ").every((one) => one.group === "lakes")).toBe(true);
    expect(findPlaces(features, "高原").every((one) => one.kind === "plateau")).toBe(true);
  });

  it("finds a place by code and name before the places of a kind", () => {
    expect(findPlaces(CHIZU_COUNTRIES, "jp")[0]?.code).toBe("JP");
    expect(findPlaces(CHIZU_COUNTRIES, "にほん")[0]?.code).toBe("JP");
    expect(findPlaces(features, "lake biwa")[0]?.name).toBe("Lake Biwa");
  });

  it("matches word starts only, and nothing for a made-up, two-kind or one-letter search", () => {
    expect(findPlaces(CHIZU_COUNTRIES, "pan")).toEqual(findPlaces(CHIZU_COUNTRIES, "Pan"));
    expect(findPlaces(CHIZU_COUNTRIES, "pan").map((one) => one.code)).not.toContain("JP");
    expect(findPlaces(features, "zzzz")).toEqual([]);
    expect(findPlaces(features, "river desert")).toEqual([]);
    expect(findPlaces(features, "!?")).toEqual([]);
    expect(findPlaces(features, "しょう")).not.toContainEqual(expect.objectContaining({ group: "capitals" }));
  });

  it("filters by any of the kinds asked and keeps everything for an empty search", () => {
    expect(findPlaces(features)).toHaveLength(features.length);
    expect(findPlaces(features, "", { tag: [] })).toHaveLength(features.length);
    const some = findPlaces(features, "", { tag: ["desert", "strait"] });
    expect(new Set(some.map((one) => one.kind))).toEqual(new Set(["desert", "strait", "channel"]));
  });
});
