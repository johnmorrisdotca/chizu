import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { expect, test } from "@playwright/test";
import { demoOrigin } from "./demo.mjs";

const site = join(dirname(fileURLToPath(import.meta.url)), "..", "site");
async function serve(page) {
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.route(`${demoOrigin}/**`, (route) => {
    const { pathname } = new URL(route.request().url());
    const file = join(site, pathname.endsWith("/") ? `${pathname}index.html` : pathname);
    if (!existsSync(file)) return route.fulfill({ status: 404, body: "" });
    return route.fulfill({
      body: readFileSync(file),
      contentType: file.endsWith(".js") ? "text/javascript" : file.endsWith(".css") ? "text/css" : "text/html",
    });
  });
  return errors;
}
for (const path of ["/", "/builder.html"]) {
  test(`Docs follows the selected language on ${path}`, async ({ page }) => {
    const errors = await serve(page);
    await page.goto(`${demoOrigin}${path}?lang=ja&seed=42`);
    const links = page.locator('header [data-say="pageDocs"]');
    const docs = page.locator('header nav > a[data-say="pageDocs"]');
    const mobile = page.locator('header kazoku-menu.fam-menu a[data-say="pageDocs"]');
    await expect(links).toHaveText(["ドキュメント", "ドキュメント"]);
    await expect(mobile).toHaveAttribute("href", "docs/ja/index.html");
    await expect(docs).toHaveAttribute("href", "docs/ja/index.html");
    await page.locator("kazoku-language-picker .opener").click();
    await page.locator('kazoku-language-picker button[data-v="en"]').click();
    await page.keyboard.press("Escape");
    await expect(docs).toHaveAttribute("href", "docs/index.html");
    await expect(mobile).toHaveAttribute("href", "docs/index.html");
    await page.locator("kazoku-language-picker .opener").click();
    await page.locator('kazoku-language-picker button[data-v="ja"]').click();
    await page.keyboard.press("Escape");
    if (await docs.isVisible()) await docs.click();
    else {
      await page.locator("header kazoku-menu.fam-menu button.opener").click();
      await mobile.click();
    }
    await expect(page).toHaveURL(`${demoOrigin}/docs/ja/index.html`);
    await expect(page.locator("html")).toHaveAttribute("lang", "ja");
    expect(errors).toEqual([]);
  });
}
test("API anchors lead through a reference and back to the native table", async ({ page }) => {
  const errors = await serve(page);
  await page.goto(`${demoOrigin}/api.html`);
  await expect(page.locator("h1")).toHaveText("Chizu API: every export");
  expect(await page.locator("article[id]").count()).toBeGreaterThan(40);
  await page.locator("#main-focusRegionFit h3 a").click();
  await expect(page.locator("h1")).toContainText("focusRegionFit");
  await expect(page.locator("main")).toContainText("map");
  await page.locator("header .lang-opener").click();
  await page.locator('header .lang a[data-lang="ja"]').click();
  await expect(page.locator("html")).toHaveAttribute("lang", "ja");
  const direct = page.locator("header nav > a").filter({ hasText: "デモ" });
  if (await direct.isVisible()) await direct.click();
  else {
    await page.locator("header kazoku-menu.fam-menu button.opener").click();
    await page.locator("header kazoku-menu.fam-menu").getByRole("link", { name: "デモ", exact: true }).click();
  }
  await expect(page.locator(".chizu-map svg")).toBeVisible();
  expect(errors).toEqual([]);
});
