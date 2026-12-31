import process from "node:process";
import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { serve } from "./demo.mjs";

const demos = [
  { name: "map", path: "/?map=divisions:jp&", ready: '[data-testid="board"][data-ready="true"] svg.chizu' },
  { name: "builder", path: "/builder.html", ready: '#bld-stage chizu-map[data-ready="true"] svg.chizu' },
];

// KAZOKU-UI-180 tracks the shared stylesheet's light muted text.
function hasKnownMutedContrast({ any }) {
  return (
    any.length > 0 &&
    any.every(
      ({ data }) =>
        data?.fgColor === "#6b6f68" &&
        data.bgColor === "#f4efe4" &&
        data.contrastRatio === 4.46 &&
        data.expectedContrastRatio === "4.5:1",
    )
  );
}

for (const { name, path, ready } of demos) {
  test(`${name} matches its screenshot`, async ({ page, browserName }) => {
    test.skip(
      browserName !== "chromium" || process.platform !== "linux",
      "Baselines use Chromium in the Linux CI image.",
    );
    await serve(page);
    const address = path.includes("?") ? path : `${path}?`;
    await page.goto(`${address}lang=en&theme=light&help=off&seed=42`);
    const view = page.locator(ready);
    await expect(view).toBeVisible();
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await page.evaluate(() => document.fonts.ready.then(() => undefined));
    await view.scrollIntoViewIfNeeded();
    const subject = name === "map" ? page.getByTestId("board") : page;
    await expect(subject).toHaveScreenshot(`${name}.png`, { animations: "disabled", caret: "hide", scale: "css" });
  });
}

for (const { name, path, pathJa, ready } of [
  ...demos,
  { name: "collage", path: "/", ready: '[data-testid="board"][data-ready="true"] svg.chizu' },
  { name: "quiz", path: "/?mode=quiz", ready: '[data-testid="question"]:not(:empty)' },
  { name: "documentation", path: "/docs/index.html", pathJa: "/docs/ja/index.html", ready: "main h1" },
]) {
  for (const language of ["en", "ja"]) {
    test(`${name} has no untracked accessibility violations in ${language}`, async ({ page, baseURL }, testInfo) => {
      const url = new URL(language === "ja" ? (pathJa ?? path) : path, baseURL);
      url.searchParams.set("lang", language);
      url.searchParams.set("seed", "42");
      await serve(page);
      await page.goto(url.href);
      await expect(page.locator(ready)).toBeVisible();
      await expect(page.locator("html")).toHaveAttribute("lang", language);
      const { passes, violations } = await new AxeBuilder({ page }).analyze();
      expect(passes.length).toBeGreaterThan(0);
      const sharedContrast = violations.find(({ id }) => id === "color-contrast");
      const known = sharedContrast?.nodes.filter(hasKnownMutedContrast) ?? [];
      if (known.length > 0) {
        testInfo.annotations.push({
          type: "known accessibility issue",
          description: `KAZOKU-UI-180: ${known.length} nodes with the shared 4.46:1 muted text contrast`,
        });
      }
      const unexpected = violations.flatMap(({ id, nodes }) => {
        const targets = nodes.filter((node) => !known.includes(node)).map(({ target }) => target);
        return targets.length > 0 ? [{ id, targets }] : [];
      });
      expect(unexpected).toEqual([]);
    });
  }
}
