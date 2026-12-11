import { configDefaults, defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    coverage: {
      provider: "v8",
      include: ["src/**/*.{ts,tsx}"],
      exclude: ["src/**/*.data.ts", "src/**/*.test.ts", "src/**/*.fixture.ts"],
      reporter: ["text", "json-summary", "html"],
      thresholds: { lines: 70, branches: 66, functions: 67, statements: 70 },
    },
    projects: [
      { test: { name: "native", testTimeout: 15000, exclude: [...configDefaults.exclude, "src/docs-site.test.js"] } },
      // The shared size check bundles all 546 public entries, including 538 separate map/feature resources.
      // Keep the native tests' deadlines unchanged while allowing this larger documentation inventory to finish.
      { test: { name: "documentation", include: ["src/docs-site.test.js"], testTimeout: 60000 } },
    ],
  },
});
