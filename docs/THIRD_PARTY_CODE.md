# Third-Party Code

Every dependency below is in `package.json` and is installed by `npm install`.
No other third-party code is vendored or copied into the repository.

## Dependencies

| Package | Why it was chosen |
|---|---|
| **next** (14.2.35) | The brief requires Next.js. Pinned to 14.2.35 rather than the 14.2.5 that `create-next-app` would otherwise resolve to, because 14.2.5 is affected by the React Server Components denial-of-service advisories disclosed in December 2025; 14.2.35 is the latest patched release on the 14.2.x line. |
| **react** / **react-dom** (18.3.1) | Required peer dependencies of Next.js 14's App Router. |
| **better-sqlite3** (11.3.0) | Synchronous SQLite driver. The app is local-first and single-user, so there is no benefit to an async driver — a synchronous API removes an entire class of race conditions and makes the query layer trivial to unit test without mocking. |
| **typescript** | The brief doesn't require TypeScript, but static types catch a large fraction of bugs in a data layer (wrong field names, wrong status strings) before they ever reach a test run. |
| **vitest** | Test runner. Chosen over Jest because it needs no extra configuration to run TypeScript/ESM code the way this project is written, and it starts in well under a second, which matters when tests are run frequently during development. |
| **@types/node, @types/react, @types/react-dom, @types/better-sqlite3** | Type definitions only — no runtime code, needed for the TypeScript compiler to understand the untyped packages above. |

## Why nothing else was added

No ORM (e.g. Prisma) is used. The schema is one table with no relationships,
so a query builder would add a build step and a generated-client layer for
no real benefit over five hand-written, fully-typed SQL statements in
`db/queries.ts`.

No CSS framework is used. The UI is one page with a handful of components,
styled with a single plain CSS file (`app/globals.css`).
