import { beforeEach } from "vitest";
import { resetDb } from "../db/client";

// Every test file imports this via vitest.config.ts's setupFiles.
// Using ':memory:' means tests never touch data/app.db and never leave
// state behind for the next run — a fresh, empty DB every single test.
process.env.DB_PATH = ":memory:";

beforeEach(() => {
  resetDb();
});
