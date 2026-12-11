import { facts } from "@johnmorrisdotca/kuni/facts";
import { geoAzimuthalEqualArea, geoProjection } from "d3-geo";
import { describe, expect, it } from "vitest";

import { COUNTRY_LOADERS } from "./data/loaders.data.ts";
import world from "./data/world.data.ts";
import { DIVISIONS_CODES, loadDivisions, loadFeatures } from "./load-entry.ts";
import { mapOutlines, pointInRing } from "./outlines.ts";
import { projectPoint, unprojectPoint } from "./project.ts";
import { seededRandom } from "./random.ts";
import type { ChizuMap } from "./types.ts";

/** Miller's cylindrical projection as the build writes it: the formula d3-geo-projection has, which is the one the data was made with. */
function millerRaw(lambda: number, phi: number): [number, number] {
  return [lambda, 1.25 * Math.log(Math.tan(Math.PI / 4 + 0.4 * phi))];
}

const points = (count: number, seed: number, latMost = 80): Array<[number, number]> => {
  const random = seededRandom(seed);
  return Array.from({ length: count }, () => [random() * 358 - 179, (random() * 2 - 1) * latMost] as [number, number]);
};

describe("a longitude and latitude on the world", () => {
  const p = world.projection;
  if (p.kind !== "miller") throw new Error("the world is drawn in Miller's projection");
  const reference = geoProjection(millerRaw).scale(p.scale).translate(p.translate).rotate([-p.centre, 0]);

  it("is where d3-geo's own projection puts it, to a hundredth of a unit, over a thousand points", () => {
    for (const [lon, lat] of points(1000, 1)) {
      const mine = projectPoint(world, lon, lat)!;
      const theirs = reference([lon, lat])!;
      expect(mine[0], `${lon},${lat}`).toBeCloseTo(theirs[0], 2);
      expect(mine[1], `${lon},${lat}`).toBeCloseTo(theirs[1], 2);
    }
  });

  it("puts the centre longitude in the middle of the canvas", () => {
    expect(projectPoint(world, 155, 0)![0]).toBeCloseTo(world.width / 2, 6);
  });

  it("is invertible", () => {
    for (const [lon, lat] of points(200, 2)) {
      const back = unprojectPoint(world, ...projectPoint(world, lon, lat)!)!;
      expect(back[0]).toBeCloseTo(lon, 6);
      expect(back[1]).toBeCloseTo(lat, 6);
    }
  });

  it("puts a town inside the country it is in", () => {
    const outlines = mapOutlines(world);
    const inside = (code: string, lon: number, lat: number) => {
      const at = world.regions.findIndex((region) => region.code === code);
      const [x, y] = projectPoint(world, lon, lat)!;
      return outlines[at]!.rings.some((ring) => pointInRing(x, y, ring));
    };
    expect(inside("JP", 139.69, 35.69)).toBe(true); // Tokyo
    expect(inside("CA", -79.38, 43.65)).toBe(true); // Toronto
    expect(inside("BR", -46.63, -23.55)).toBe(true); // São Paulo
    expect(inside("AU", 151.21, -33.87)).toBe(true); // Sydney
    expect(inside("FR", 2.35, 48.86)).toBe(true); // Paris
    expect(inside("DE", 2.35, 48.86)).toBe(false); // and not in Germany
  });

  it("puts a place just east of the seam at the far left and just west of it at the far right", () => {
    const seam = p.centre - 180;
    expect(projectPoint(world, seam + 1, 0)![0]).toBeLessThan(world.width * 0.01);
    expect(projectPoint(world, seam - 1, 0)![0]).toBeGreaterThan(world.width * 0.99);
  });
});

describe("a longitude and latitude on a country alone", () => {
  it("is where d3-geo's own projection puts it, for a dozen countries", async () => {
    for (const code of ["jp", "fr", "us", "ru", "cl", "nz", "no", "au", "br", "eg", "in", "sg"]) {
      const map = (await COUNTRY_LOADERS[code]!()).default as ChizuMap;
      const p = map.projection;
      if (p.kind !== "azimuthal-equal-area") throw new Error(code);
      const reference = geoAzimuthalEqualArea()
        .rotate([-p.centre[0], -p.centre[1]])
        .scale(p.scale)
        .translate(p.translate);
      for (const [lon, lat] of points(60, 3, 85)) {
        const theirs = reference([lon, lat]);
        if (!theirs) continue;
        const mine = projectPoint(map, lon, lat);
        if (mine === null) continue;
        expect(mine[0], `${code} ${lon},${lat}`).toBeCloseTo(theirs[0], 2);
        expect(mine[1], `${code} ${lon},${lat}`).toBeCloseTo(theirs[1], 2);
      }
    }
  });

  it("puts the country's own towns inside its drawn outline, and brings them back", async () => {
    const jp = (await COUNTRY_LOADERS.jp!()).default;
    const [x, y] = projectPoint(jp, 135.5, 34.69)!; // Osaka
    expect(mapOutlines(jp)[0]!.rings.some((ring) => pointInRing(x, y, ring))).toBe(true);
    const back = unprojectPoint(jp, x, y)!;
    expect(back[0]).toBeCloseTo(135.5, 6);
    expect(back[1]).toBeCloseTo(34.69, 6);
  });

  it("is invertible everywhere the projection covers", async () => {
    const nz = (await COUNTRY_LOADERS.nz!()).default;
    for (const [lon, lat] of points(100, 4, 60)) {
      const there = projectPoint(nz, lon, lat);
      if (there === null) continue;
      const back = unprojectPoint(nz, there[0], there[1]);
      if (back === null) continue;
      expect(back[0]).toBeCloseTo(lon, 5);
      expect(back[1]).toBeCloseTo(lat, 5);
    }
  });
});

function expectPoint(map: ChizuMap, lon: number, lat: number, expected: [number, number]) {
  const projectionOnly = { projection: map.projection };
  const actual = projectPoint(projectionOnly, lon, lat)!;
  expect(actual).not.toBeNull();
  expect(Math.hypot(actual[0] - expected[0], actual[1] - expected[1])).toBeLessThan(1);
  const back = unprojectPoint(projectionOnly, ...actual)!;
  expect(back[0]).toBeCloseTo(lon, 6);
  expect(back[1]).toBeCloseTo(lat, 6);
}

describe("a longitude and latitude on a subdivision map", () => {
  it.each(DIVISIONS_CODES.filter((code) => code !== "US-CA" && code !== "UM-ISLANDS"))(
    "aligns %s's capital with the existing d3-geo marker within one canvas unit",
    async (code) => {
      const map = (await loadDivisions(code))!;
      const country = code.split("-")[0]!;
      const { lon, lat } = facts(country)!.capitalPoint!;
      const features = (await loadFeatures(map))!.features;
      expectPoint(map, lon, lat, features.find((one) => one.code === `capital-${country}`)!.centroid);
    },
    60_000,
  );

  // The seat coordinates are the pinned kuni data and the overrides in scripts/features-config.mjs.
  it.each([
    ["us", "US-AK", -134.4197, 58.3019], // Juneau
    ["us", "US-HI", -157.86, 21.3], // Honolulu
    ["us", "US-WA", -122.89, 47.04], // Olympia
    ["ca", "CA-ON", -79.39, 43.67], // Toronto
    ["ca", "CA-BC", -123.37, 48.42], // Victoria
    ["ca", "CA-NU", -68.52, 63.75], // Iqaluit
    ["jp", "JP-47", 127.68, 26.21], // Naha
  ] as const)("aligns %s's seat %s with its existing d3-geo marker", async (code, seat, lon, lat) => {
    const map = (await loadDivisions(code))!;
    const features = (await loadFeatures(map))!.features;
    expectPoint(map, lon, lat, features.find((one) => one.code === `seat-${seat}`)!.centroid);
  });

  it.each(["us", "jp", "um-islands", "us-ca"])(
    "round trips every drawn vertex of %s, including inset edges",
    async (code) => {
      const map = (await loadDivisions(code))!;
      for (const [index, outline] of mapOutlines(map).entries()) {
        for (const ring of outline.rings) {
          let error = 0;
          for (let at = 0; at < ring.points.length; at += 2) {
            const x = ring.points[at]!;
            const y = ring.points[at + 1]!;
            const lonLat = unprojectPoint(map, x, y);
            const back = lonLat && projectPoint(map, ...lonLat);
            error = Math.max(error, back ? Math.hypot(back[0] - x, back[1] - y) : Infinity);
          }
          expect(error, `${code}/${map.regions[index]!.code}`).toBeLessThan(1);
        }
      }
    },
  );

  it("keeps Washington's Canadian border on the main US canvas", async () => {
    const map = (await loadDivisions("us"))!;
    // Longitude and latitude taken from Natural Earth's Washington border with British Columbia.
    expectPoint(map, -122.75328, 48.99246, [107.3, 1.44]);
  });

  // Natural Earth's map-unit label points, projected into the island boxes with d3-geo.
  it.each([
    ["Midway", -177.374953, 28.207437, [419.92, 115.6]],
    ["Wake", 166.644535, 19.285663, [223.8, 369.81]],
    ["Navassa", -75.012107, 18.40587, [860.49, 122.14]],
  ] satisfies [string, number, number, [number, number]][])(
    "places %s in its own inset",
    async (_, lon, lat, expected) => {
      expectPoint((await loadDivisions("um-islands"))!, lon, lat, expected);
    },
  );

  it("returns null for inset margins, for an inset-only map's gaps and for missing projection settings", async () => {
    const map = (await loadDivisions("us"))!;
    expect(unprojectPoint(map, 21, 670)).toBeNull(); // Blank space left of the Alaska outline.
    const islands = (await loadDivisions("um-islands"))!;
    expect(unprojectPoint(islands, 5, 5)).toBeNull();
    expect(projectPoint(islands, 0, 0)).toBeNull();
    const custom = { projection: { kind: "other", description: "Unknown" } } as const;
    expect(projectPoint(custom, 10, 51)).toBeNull();
    expect(unprojectPoint(custom, 500, 500)).toBeNull();
    expect(projectPoint(map, NaN, 45)).toBeNull();
    expect(unprojectPoint(map, 20, Infinity)).toBeNull();
  });
});

describe("the United States and Canada on one map", () => {
  it("keeps the native codes and joins neighbours across the border", async () => {
    const [map, us, ca] = await Promise.all([loadDivisions("US-CA"), loadDivisions("us"), loadDivisions("ca")]);
    expect(DIVISIONS_CODES).toContain("US-CA");
    expect(map?.id).toBe("divisions-us-ca");
    const codes = (map: ChizuMap) => map.regions.map((region) => region.iso).sort();
    expect(codes(map!)).toEqual([...codes(us!), ...codes(ca!)].sort());
    expect(map?.regions.find((region) => region.code === "AK")?.neighbors).toContain("YT");
    expect(map?.regions.find((region) => region.code === "BC")?.neighbors).toContain("WA");
    expect(map?.insets.map(({ code }) => code)).toEqual(["HI"]);
  });

  // Coordinates from kuni and the seat overrides, projected independently with d3-geo and the pinned outlines.
  it.each([
    ["Washington, DC", -77.04, 38.9, [852.36, 533.64]],
    ["Ottawa", -75.69, 45.42, [827.63, 447.9]],
    ["Juneau", -134.4197, 58.3019, [360.19, 313.53]],
    ["Iqaluit", -68.52, 63.75, [760.52, 203.14]],
    ["Honolulu", -157.86, 21.3, [196.61, 741.88]],
  ] satisfies [string, number, number, [number, number]][])(
    "places %s within a pixel",
    async (_, lon, lat, expected) => {
      expectPoint((await loadDivisions("us-ca"))!, lon, lat, expected);
    },
  );
});
