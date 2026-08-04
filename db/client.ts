import Database from "better-sqlite3";
import fs from "node:fs";
import path from "node:path";

let db: Database.Database | null = null;

function createConnection(): Database.Database {
  // Read lazily, not as a frozen module-level constant: this module can be
  // imported before test setup sets DB_PATH, and a constant would freeze
  // the wrong value at that earlier import time.
  const DB_PATH = process.env.DB_PATH ?? path.join(process.cwd(), "data", "app.db");

  if (DB_PATH !== ":memory:") {
    const dir = path.dirname(DB_PATH);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  }

  const connection = new Database(DB_PATH);
  connection.pragma("journal_mode = WAL");
  connection.pragma("foreign_keys = ON");

  const schemaPath = path.join(process.cwd(), "db", "schema.sql");
  const schema = fs.readFileSync(schemaPath, "utf-8");
  connection.exec(schema);

  return connection;
}

// A module-level singleton means every API route reuses one open connection
// instead of opening a new file handle per request.
export function getDb(): Database.Database {
  if (!db) db = createConnection();
  return db;
}

// Tests need to blow away the in-memory DB between files/suites.
export function resetDb(): void {
  if (db) db.close();
  db = null;
}
