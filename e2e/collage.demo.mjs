// The map the demo opens on: the United States, Japan and Italy side by side, working as one map.
import { expect, test } from "@playwright/test";

import { at, noSidewaysScroll, open, press, region, svg } from "./demo.mjs";

test("the demo opens on three countries, each in a colour of its own, with a clean address", async ({ page }) => {
  const errors = await open(page);
  await expect(svg(page)).toHaveAttribute("data-map", "collage");
  await expect(page.locator(at("map"))).toHaveValue("collage");
  await expect(page.locator("#names tbody tr")).toHaveCount(208);
  await expect(page.locator(at("info-name"))).toHaveText("United States, Japan and Italy: 208 places");
  await expect(region(page, "US-TX")).toHaveClass(/cz-tone-group1/);
  await expect(region(page, "JP-13")).toHaveClass(/cz-tone-group2/);
  await expect(region(page, "IT-AL")).toHaveClass(/cz-tone-group3/);
  expect(new URL(page.url()).searchParams.has("map")).toBe(false);
  await noSidewaysScroll(page);
  expect(errors).toEqual([]);
});

test("a place in each country is pressed where it is drawn, Alaska and Okinawa in their boxes", async ({
  page,
}, testInfo) => {
  for (const [code, name] of [
    ["US-TX", "Texas"],
    ["US-AK", "Alaska"],
    ["JP-1", "Hokkaidō"],
    ["JP-47", "Okinawa"],
  ]) {
    // A press zooms in on the place, so each starts from the whole map.
    await open(page);
    await press(page, code, testInfo);
    await expect(page.locator(at("info-name"))).toContainText(name);
  }
  await page.locator("#names tbody tr[data-code='IT-AL']").click();
  await expect(page.locator(at("info-name"))).toContainText("Alessandria");
});

test("one country is a part: the map frames it, and the address opens the same view again", async ({ page }) => {
  await open(page);
  await page.locator(at("part")).selectOption("Italy");
  await expect(page.locator("#names tbody tr")).toHaveCount(110);
  await expect(region(page, "US-TX")).toHaveClass(/cz-tone-faint/);
  await expect(page).toHaveURL(/map=collage/);
  await open(page, new URL(page.url()).search);
  await expect(page.locator(at("part"))).toHaveValue("Italy");
});

test("a quiz asks about the three countries, and another map can be chosen", async ({ page }) => {
  await open(page);
  await page.locator(`${at("modes")} button[data-value="quiz"]`).click();
  await expect(page.locator(`${at("choices")} button`)).toHaveCount(4);
  await expect(page).toHaveURL(/map=collage/);
  await page.locator(at("map")).selectOption("divisions:jp");
  await expect(svg(page)).toHaveAttribute("data-map", "divisions-jp");
});

test("the code draws the three countries", async ({ page }) => {
  await open(page);
  await expect(page.locator(at("code"))).toContainText('["us", "jp", "it"].map((code) => loadDivisions(code))');
});
