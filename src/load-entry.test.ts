import { expect, it } from "vitest";
import { loadCountry, loadDivisions, loadFeatures } from "./load-entry.ts";

it("returns null for map and layer ids outside the loader tables", async () => {
  for (const key of ["not-a-map", "constructor", "__proto__"]) {
    expect(await loadCountry(key)).toBeNull();
    expect(await loadDivisions(key)).toBeNull();
    expect(await loadFeatures({ id: key })).toBeNull();
  }
});
