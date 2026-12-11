import { describe, expect, it } from "vitest";
import { loadElementMap, readMapColors, readMapData } from "./element.ts";
import WORLD from "./world-entry.ts";

describe("loading a map for an embed", () => {
  it("accepts case-insensitive built-in IDs and keeps countries distinct from their subdivisions", async () => {
    expect(await loadElementMap("WORLD")).toBe(WORLD);
    const [country, prefectures] = await Promise.all([loadElementMap("COUNTRY-JP"), loadElementMap("divisions-jp")]);
    expect(country?.id).toBe("country-jp");
    expect(country?.regions).toHaveLength(1);
    expect(prefectures?.id).toBe("divisions-jp");
    expect(prefectures?.regions).toHaveLength(47);
  });

  it.each(["", "jp", "country-", "country-nowhere", "features-world"])(
    "rejects an unavailable map ID %s",
    async (id) => {
      expect(await loadElementMap(id)).toBeNull();
    },
  );
});

describe("choropleth figures in an embed", () => {
  it("preserves zero, negative and fractional figures keyed by their region codes", () => {
    expect(readMapData('{"JP-13":0,"JP-27":-2,"JP-26":0.5}')).toEqual({
      "JP-13": 0,
      "JP-27": -2,
      "JP-26": 0.5,
    });
    expect(readMapData(null)).toEqual({});
    expect(readMapData("")).toEqual({});
  });

  it.each([
    "{",
    "null",
    "42",
    "[1, 2]",
    '{"JP":1,"CA":"2"}',
    '{"JP":1e400}',
    '{"JP":null}',
    '{"JP":{"value":1}}',
    '{"JP 13":1}',
    `{"${"x".repeat(41)}":1}`,
  ])("rejects the whole figure set when its shape, code or value is invalid (%s)", (data) => {
    expect(readMapData(data)).toBeNull();
  });

  it("accepts the maximum number of figures and rejects a larger set or an oversized attribute", () => {
    const figures = Object.fromEntries(Array.from({ length: 1500 }, (_, index) => [`R${index}`, 0]));
    expect(readMapData(JSON.stringify(figures))).toEqual(figures);
    expect(readMapData(JSON.stringify({ ...figures, R1500: 1 }))).toBeNull();
    expect(readMapData(`{}${" ".repeat(16_000)}`)).toBeNull();
  });
});

describe("colour overrides in an embed", () => {
  it("trims padding and accepts the last colour when a region is repeated", () => {
    expect(readMapColors("  ")).toEqual({});
    expect(readMapColors(" JP: red , JP: blue ")).toEqual({ JP: "blue" });
  });

  it("rejects more than 1,500 overrides even when the attribute is within the size limit", () => {
    const colors = Array.from({ length: 1501 }, () => "JP:red");
    expect(readMapColors(colors.slice(0, -1).join(","))).toEqual({ JP: "red" });
    expect(readMapColors(colors.join(","))).toBeNull();
  });
});
