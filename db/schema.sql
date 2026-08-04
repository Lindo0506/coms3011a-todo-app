-- Single table is enough for a single-user, single-entity app.
-- Status is constrained at the DB level so bad data can never be written,
-- even if a bug in the UI tries to send something else.
CREATE TABLE IF NOT EXISTS tasks (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  title       TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  due_date    TEXT,                     -- ISO date string 'YYYY-MM-DD', nullable
  topic       TEXT NOT NULL,
  status      TEXT NOT NULL DEFAULT 'Todo'
              CHECK (status IN ('Todo', 'In-Progress', 'Complete')),
  archived    INTEGER NOT NULL DEFAULT 0 CHECK (archived IN (0, 1)),
  archived_at TEXT,                     -- set when archived = 1
  created_at  TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at  TEXT NOT NULL DEFAULT (datetime('now'))
);

-- Read patterns are always "active tasks" or "sorted lists", so index the
-- columns that drive both.
CREATE INDEX IF NOT EXISTS idx_tasks_archived ON tasks(archived);
CREATE INDEX IF NOT EXISTS idx_tasks_due_date ON tasks(due_date);
CREATE INDEX IF NOT EXISTS idx_tasks_topic ON tasks(topic);
