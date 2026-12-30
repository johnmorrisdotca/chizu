import { readFileSync, statSync } from "node:fs";
import { describe, expect, it } from "vitest";

// Each list is its own entry, so the data files are held to a size each: a page pays for the one it imports.
describe("the airports' and harbours' data files", () => {
  it("stay within their size", () => {
    expect(statSync("src/ports-data/airports.data.ts").size).toBeLessThan(200_000);
    expect(statSync("src/ports-data/harbours.data.ts").size).toBeLessThan(200_000);
    expect(statSync("src/ports-data/runways.data.ts").size).toBeLessThan(100_000);
    expect(statSync("src/ports-data/volcanoes.data.ts").size).toBeLessThan(70_000);
    expect(statSync("src/ports-data/bridges.data.ts").size).toBeLessThan(30_000);
    expect(statSync("src/ports-data/plates.data.ts").size).toBeLessThan(120_000);
  });
  it("are written by the build script and say what they were made from", () => {
    const scripts = {
      airports: "ports",
      harbours: "ports",
      runways: "ports",
      volcanoes: "sights",
      bridges: "sights",
      plates: "sights",
    };
    for (const [file, script] of Object.entries(scripts)) {
      const text = readFileSync(`src/ports-data/${file}.data.ts`, "utf8");
      expect(text).toContain(`WRITTEN BY scripts/build-${script}.mjs`);
      expect(text).toMatch(/retrieved \d{4}-\d{2}-\d{2}/);
    }
  });
});
