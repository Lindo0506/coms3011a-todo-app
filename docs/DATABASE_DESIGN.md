# Database Design

## Engine

SQLite, accessed through `better-sqlite3`. The database file lives at
`data/app.db` (created automatically on first run) and is excluded from
version control via `.gitignore` — it is local, per-user state, not source
code.

## Schema

There is a single table, because there is a single entity (`tasks`) and no
relationships to model.

```sql
CREATE TABLE tasks (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  title       TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  due_date    TEXT,                     -- ISO date string 'YYYY-MM-DD', nullable
  topic       TEXT NOT NULL,
  status      TEXT NOT NULL DEFAULT 'Todo'
              CHECK (status IN ('Todo', 'In-Progress', 'Complete')),
  archived    INTEGER NOT NULL DEFAULT 0 CHECK (archived IN (0, 1)),
  archived_at TEXT,
  created_at  TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at  TEXT NOT NULL DEFAULT (datetime('now'))
);
```

The full source is in `db/schema.sql`, applied automatically the first time
the app connects to the database.

## Design decisions and why

**Status is a `CHECK` constraint, not a free-text column.**
The three statuses (Todo, In-Progress, Complete) are fixed by the brief and
are not user-customisable, so the constraint is enforced at the database
level — an application bug cannot silently write an invalid status.

**"Overdue" is not a column.** It is derived at read time in
`lib/overdue.ts` from `due_date`, `status`, and `archived`. A stored
"is_overdue" column would go stale on its own every time midnight passes,
even if no one touches the row — so it would need a scheduled job just to
stay correct. Deriving it on every read means it is always correct and
there is nothing to keep in sync. This also directly satisfies the brief's
requirement that overdue is *indicated*, not a fourth status.

**Archiving is a flag, not a delete or a move.** `archived` (0/1) plus
`archived_at` marks a task as archived without moving or deleting the row.
The brief requires that a task "cannot be deleted, only archived, so that
it remains viewable" — a boolean flag on the same row satisfies this with
the least complexity: the row is retrieved with `SELECT * FROM tasks WHERE
id = ?` whether it's active or archived; only the *default list* query adds
`WHERE archived = 0`.

**No foreign keys / relationships.** There is one table because there is
one kind of entity in the brief. `topic` is a plain text column rather than
a `topics` table with a foreign key, since the brief does not require topic
management (renaming a topic across tasks, listing all topics, etc.) — only
sorting by it, which a text column supports directly.

**Timestamps are DB-generated, not app-generated.** `created_at`,
`updated_at`, and `archived_at` all use SQLite's `datetime('now')` rather
than a timestamp computed in JavaScript, so they can never be missed or
computed inconsistently across the several code paths that create or
mutate a row.

## Persistence guarantee

Because everything is written to a real SQLite file (WAL mode, so it
survives a hard stop) rather than kept in memory, stopping and restarting
the app (`Ctrl+C`, then `npm run start` again) reads the same file and all
tasks — active and archived — are exactly as they were left.
