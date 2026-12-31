import { expect, it } from "vitest";

import { codeFor } from "../demo/tools.js";

it.each(["mount", "draw"])("the page's three countries have code of their own to %s them", (kind) => {
  const code = codeFor({ mapKey: "collage", language: "ja" }, kind);
  expect(code).toContain('["us", "jp", "it"].map((code) => loadDivisions(code))');
  expect(code).toContain(kind === "mount" ? "mountChizu(country, {" : "drawChizu(map, {");
  expect(code).toContain('language: "ja"');
});
