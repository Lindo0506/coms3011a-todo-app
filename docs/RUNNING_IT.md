# Running It

## Requirements

- **Node.js v22.x** (developed and tested on v22.22.2). Any Node 20+ should
  work since nothing here uses bleeding-edge APIs, but v22 is what was
  actually used.
- No global installs are required — `npm` (bundled with Node) is enough.

## From a clean clone

```bash
git clone <your-repo-url>
cd <repo-folder>
npm install
npm run build
npm run start
```

Then open **http://localhost:3000** in a browser.

`npm run build` compiles the app for production and type-checks it;
`npm run start` runs the compiled server. (`npm run dev` also works for
local development, with hot reload, if you prefer that over build+start.)

The SQLite file is created automatically on first run at `data/app.db` —
there is no separate migration or seed step.

To stop the server, `Ctrl+C`. Data persists in `data/app.db`; running
`npm run start` again picks up exactly where it left off.

## Running the tests

```bash
npm test
```

This runs the full Vitest suite (`tests/*.test.ts`) against a throwaway
in-memory SQLite database (`DB_PATH=':memory:'`, wired up in
`tests/setup.ts`), so tests never read or write `data/app.db` and leave
nothing behind.

## Command summary

| Command | What it does |
|---|---|
| `npm install` | Installs all dependencies |
| `npm run build` | Production build + type check |
| `npm run start` | Runs the built app (requires `npm run build` first) |
| `npm run dev` | Runs the app in development mode with hot reload |
| `npm test` | Runs the automated test suite |
