import { geoArea } from "d3-geo";
import { describe, expect, it } from "vitest";
import { BRIDGES, BRIDGES_CREDIT } from "./bridges-entry.ts";
import { DIVISIONS_GEO_CODES, loadDivisionsGeo } from "./divisions-geo-entry.ts";
import { PLATE_EDGES, PLATE_NAMES, PLATES_CREDIT } from "./plates-entry.ts";
import type { ChizuPort } from "./ports.ts";
import { VOLCANOES, VOLCANOES_CREDIT } from "./volcanoes-entry.ts";

const sound = (list: readonly ChizuPort[], kind: ChizuPort["kind"], ends: readonly number[]) => {
  expect(new Set(list.map((one) => one.id)).size).toBe(list.length);
  list.forEach((one, index) => {
    expect(one.kind).toBe(kind);
    expect(one.id, one.id).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
    expect(one.name.ja, one.id).toMatch(/[\u3040-\u30ff\u4e00-\u9fff]/);
    expect(one.name.ja, one.id).not.toMatch(/[()]/);
    expect(one.country, one.id).toMatch(one.id === "crimean-bridge" ? /^$/ : /^[A-Z]{2}$/);
    expect(Math.abs(one.lat), one.id).toBeLessThanOrEqual(90);
    expect(Math.abs(one.lon), one.id).toBeLessThanOrEqual(180);
    expect(one.tier, one.id).toBe(index < ends[0]! ? 1 : index < ends[1]! ? 2 : 3);
  });
};
const named = (list: readonly ChizuPort[], id: string) => list.find((one) => one.id === id);

describe("the volcanoes", () => {
  it("are sound, best known first, in tiers that end at the 50th and the 150th", () => {
    sound(VOLCANOES, "volcano", [50, 150]);
    expect(VOLCANOES[0]?.id).toBe("mount-kilimanjaro");
  });
  it("hold the ones Wikidata files as mountains and islands, and none of another world", () => {
    for (const id of ["mount-elbrus", "stromboli", "krakatoa", "santorini", "mount-kenya", "eyjafjallajokull"])
      expect(named(VOLCANOES, id), id).toBeDefined();
    expect(named(VOLCANOES, "olympus-mons")).toBeUndefined();
  });
  it("have a height no mountain passes, and stand where they are", () => {
    for (const one of VOLCANOES) if (one.elevation) expect(Math.abs(one.elevation), one.id).toBeLessThan(6900);
    expect(VOLCANOES.filter((one) => one.elevation === undefined).length).toBeLessThan(8);
    expect(named(VOLCANOES, "mount-lawu")?.lat).toBeCloseTo(-7.6, 1);
    expect(named(VOLCANOES, "mount-erebus")?.country).toBe("AQ");
  });
});

describe("the bridges", () => {
  it("are sound, best known first, in tiers that end at the 40th and the 90th", () => {
    sound(BRIDGES, "bridge", [40, 90]);
    expect(BRIDGES[0]).toMatchObject({ id: "golden-gate-bridge", span: 1280 });
  });
  it("have no span longer than the longest there is, nor than the bridge", () => {
    for (const { id, span, length } of BRIDGES) {
      expect(span ?? 0, id).toBeLessThanOrEqual(2023);
      if (span && length) expect(span, id).toBeLessThan(length);
    }
    expect(named(BRIDGES, "great-belt-fixed-link")?.span).toBe(1624);
  });
  it("leave out one that has fallen", () => {
    expect(BRIDGES.some((one) => /Morandi|Polcevera|Francis Scott Key/.test(one.name.en))).toBe(false);
  });
});

describe("the plate edges", () => {
  it("name both plates, and the one that goes under where one does", () => {
    expect(new Set(PLATE_EDGES.map((edge) => edge.id)).size).toBe(PLATE_EDGES.length);
    expect(Object.keys(PLATE_NAMES)).toHaveLength(52);
    for (const { id, plates, under } of PLATE_EDGES) {
      for (const code of plates) expect(PLATE_NAMES[code]?.ja, id).toMatch(/プレート$/);
      if (under) expect(plates, id).toContain(under);
    }
    const under = (a: string, b: string) =>
      PLATE_EDGES.find((edge) => edge.under && edge.plates.includes(a) && edge.plates.includes(b))?.under;
    // the Nazca plate under South America, the Pacific under Japan's north and the Philippine Sea's under its south
    expect([under("NZ", "SA"), under("PA", "OK"), under("PS", "ON"), under("PA", "TO")]).toEqual([
      "NZ",
      "PA",
      "PS",
      "PA",
    ]);
    expect(PLATE_EDGES.find((edge) => edge.id === "eu-na" || edge.id === "na-eu")?.under).toBeUndefined();
  });
  it("are lines on the Earth", () => {
    for (const { id, lines } of PLATE_EDGES)
      for (const line of lines) {
        expect(line.length, id).toBeGreaterThan(1);
        for (const [lon, lat] of line) expect(Math.abs(lon) <= 180 && Math.abs(lat) <= 90, id).toBe(true);
      }
  });
});

it("credits each in both languages, the plates with the names their licence asks for", () => {
  for (const credit of [VOLCANOES_CREDIT, BRIDGES_CREDIT]) {
    expect(credit.en).toContain("Wikidata");
    expect(credit.ja).toContain("Wikidata");
  }
  for (const text of Object.values(PLATES_CREDIT)) expect(text).toMatch(/Peter Bird.*Hugo Ahlenius, Nordpil.*ODC-By/);
});

it("has no region of a country that is inside out, which on a sphere is the whole Earth but itself", async () => {
  for (const code of DIVISIONS_GEO_CODES)
    for (const { geometry, properties } of (await loadDivisionsGeo(code))!.features) {
      const polygons = geometry.type === "Polygon" ? [geometry.coordinates] : geometry.coordinates;
      for (const coordinates of polygons)
        expect(geoArea({ type: "Polygon", coordinates } as never), `${code} ${properties.code}`).toBeLessThan(6);
    }
});
