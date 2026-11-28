import { defineConfig } from "vitest/config";
import { fileURLToPath } from "node:url";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  resolve: {
    // `@/…` imports, straight from tsconfig.json.
    tsconfigPaths: true,
    alias: {
      // lib/ai/* imports "server-only", which throws outside React's server environment.
      // In tests that module runs in Node anyway — use the package's own no-op build
      // (by file path: the package doesn't export it as a subpath).
      "server-only": fileURLToPath(new URL("./node_modules/server-only/empty.js", import.meta.url)),
    },
  },
  test: {
    // Pure functions and the store run in plain Node (fast).
    // Tests that need a DOM opt in with a `@vitest-environment jsdom` comment at the top.
    environment: "node",
    setupFiles: ["./vitest.setup.ts"],
  },
});
