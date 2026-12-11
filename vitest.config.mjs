import { configDefaults, defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    coverage: {
      provider: "v8",
      include: ["src/**/*.{ts,tsx}"],
      exclude: ["src/**/*.data.ts", "src/**/*.test.ts", "src/**/*.fixture.ts"],
      reporter: ["text", "json-summary", "html"],
      thresholds: { lines: 72, branches: 68, functions: 70, statements: 72 },
    },
    projects: [
      {
        test: {
          name: "native",
          testTimeout: 15000,
          exclude: [...configDefaults.exclude, ".cache/**", "src/docs-site.test.js"],
        },
      },
      // The shared size check bundles all 546 public entries, including 538 separate map/feature resources.
      // Keep the native tests' deadlines unchanged while allowing this larger documentation inventory to finish.
      { test: { name: "documentation", include: ["src/docs-site.test.js"], testTimeout: 60000 } },
    ],
  },
});
