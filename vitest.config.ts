import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "node",
    setupFiles: ["./tests/setup.ts"],
    // Force serial execution: each test resets the shared in-memory DB
    // singleton, so tests must not run concurrently against it.
    fileParallelism: false,
  },
});
