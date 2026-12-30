// The Places row: airports, harbours, volcanoes, bridges and the plates' edges over the map, one at a time, each with its
// credit under the map, kept in the address; a map of regions says that it has none.
import { expect, test } from "@playwright/test";

import { at, noSidewaysScroll, open, tap } from "./demo.mjs";

const marks = (page, part) => page.locator(`${at("board")} ${part}`);

test("each kind of place is marked on the world, with whose list it is, and goes when it is turned off", async ({
  page,
}, testInfo) => {
  const errors = await open(page, "?map=world");
  await expect(page.locator(at("places-credit"))).toBeHidden();
  for (const [kind, mark, credit] of [
    ["airports", ".cz-airport", "Wikidata"],
    ["harbours", ".cz-harbour", "Natural Earth"],
    ["volcanoes", '.cz-volcano[data-port="mount-fuji"]', "Volcanoes: Wikidata"],
    ["bridges", '.cz-bridge[data-port="golden-gate-bridge"]', "Bridges: Wikidata"],
    ["plates", '.cz-overlay-line[data-id="nz-sa-nz"]', "Hugo Ahlenius, Nordpil (ODC-By 1.0)"],
  ]) {
    await tap(page, `${at("places")} button[data-value="${kind}"]`, testInfo);
    await expect(marks(page, mark).first()).toBeAttached();
    if (kind !== "plates") expect((await marks(page, mark).first().boundingBox()).width).toBeGreaterThan(7);
    await expect(page.locator(at("places-credit"))).toContainText(credit);
    expect(page.url()).toContain(`places=${kind}`);
  }
  await expect(marks(page, ".cz-port")).toHaveCount(0);
  await tap(page, `${at("places")} button[data-value="off"]`, testInfo);
  await expect(marks(page, ".cz-overlay-line")).toHaveCount(0);
  await expect(page.locator(at("places-credit"))).toBeHidden();
  await noSidewaysScroll(page);
  expect(errors).toEqual([]);
});

test("the plates' edges stay when the sample overlays come and go, and Places comes back from the address", async ({
  page,
}, testInfo) => {
  const errors = await open(page, "?map=world&places=plates&lang=ja");
  const edge = marks(page, '.cz-overlay-line[data-id="nz-sa-nz"]').first();
  await expect(edge).toBeAttached();
  await expect(page.locator(at("places-credit"))).toContainText("プレートの境界");
  await tap(page, `${at("overlays")} button[data-value="true"]`, testInfo);
  await expect(marks(page, '.cz-overlay-area[data-id="night"]').first()).toBeAttached();
  await expect(edge).toBeAttached();
  await tap(page, `${at("overlays")} button[data-value="false"]`, testInfo);
  await expect(marks(page, ".cz-overlay-area")).toHaveCount(0);
  await expect(edge).toBeAttached();
  expect(errors).toEqual([]);
});

test("a map of regions says it shows no places, and a country's own map shows its own", async ({ page }) => {
  await open(page, "?map=divisions:jp&places=volcanoes");
  await expect(page.locator(at("places-credit"))).toContainText("Choose the world or a country on its own");
  await open(page, "?map=country:jp&places=volcanoes");
  await expect(marks(page, '.cz-volcano[data-port="mount-aso"]').first()).toBeAttached();
  await expect(marks(page, '.cz-volcano[data-port="vesuvius"]')).toHaveCount(0);
});
