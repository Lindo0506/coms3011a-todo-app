# Todo — COMS3011A Lab 1

A local-first todo application built with Next.js and SQLite. No accounts,
no deployment — download it, run it with Node, and it serves the one user
on that machine.

## Quick start

```bash
npm install
npm run build
npm run start
```

Open http://localhost:3000. See [`docs/RUNNING_IT.md`](docs/RUNNING_IT.md)
for full details, including how to run the tests.

## Documentation

- [`docs/THIRD_PARTY_CODE.md`](docs/THIRD_PARTY_CODE.md) — every installed
  package and why it was chosen
- [`docs/DATABASE_DESIGN.md`](docs/DATABASE_DESIGN.md) — the schema and the
  reasoning behind each design decision
- [`docs/RUNNING_IT.md`](docs/RUNNING_IT.md) — Node version and exact
  commands to install, run, and test from a clean clone

## Features

- Create, edit, and archive tasks (title, description, due date, topic)
- Archiving hides a task from the active list without ever deleting it
- List view sortable by topic, status, or due date
- Fixed statuses: Todo, In-Progress, Complete
- Overdue tasks are visibly flagged — overdue is not a fourth status
- All data persists in SQLite; restarting the app keeps everything
