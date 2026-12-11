import { readdirSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

describe("TypeScript directives", () => {
  it("keeps type checking enabled and documents each expected error", () => {
    const problems = [];
    for (const folder of ["src", "scripts", "examples"]) {
      for (const entry of readdirSync(folder, { recursive: true })) {
        if (!/\.[cm]?tsx?$/.test(entry) || entry.endsWith(".data.ts")) continue;
        const file = `${folder}/${entry}`;
        const source = readFileSync(file, "utf8");
        for (const [comment, directive, reason] of source.matchAll(
          /^\s*(?:\/{2,3}|\/\*+|\*)\s*(@ts-(?:ignore|nocheck|expect-error))\b([^\r\n*]*)/gm,
        )) {
          if (directive !== "@ts-expect-error" || reason.trim().length < 3) {
            problems.push(`${file}: ${comment.trim()}`);
          }
        }
      }
    }
    expect(problems).toEqual([]);
  });
});
