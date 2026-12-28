# Development

How to run flowdock™ on your own computer.

## You need

- [mise](https://mise.jdx.dev/), which installs the right Node and pnpm ([ADR-017](../architecture/architecture-decisions/ADR-017-pin-tool-versions-with-mise.md)).
- Docker, for PostgreSQL.

## First time

1. `mise install`
2. `pnpm install`
3. `cp .env.example .env`, then choose your own password in `.env`.

## Every day

| Command | What it does |
| --- | --- |
| `docker compose up -d` | Starts PostgreSQL in the background |
| `pnpm dev` | Starts the backend and the operations app, and restarts or reloads them when you save |
| `pnpm check` | Type check, lint, tests and formatting. Run it before a commit |
| `pnpm format` | Formats the code |
| `docker compose stop` | Stops PostgreSQL and keeps the data |

## How `pnpm dev` starts everything

One command starts both apps, in one terminal:

1. `pnpm dev` runs the `dev` script in the root `package.json`, which is `turbo run dev`.
2. Turborepo looks for a `dev` script in every app and starts them all at the same time.

| App | Its own `dev` script | Address | When you save a file |
| --- | --- | --- | --- |
| Backend | `node --watch src/server.ts` | <http://localhost:3000> | Node restarts it. Reload the page to see the new answer |
| Operations app | `vite` | <http://localhost:5173> | Vite updates the page, usually without reloading |

They stay two separate programs. Each line in the terminal starts with the app it comes from, such as `@flowdock/backend:dev`. `Ctrl + C` stops both.

A new app joins by itself, as long as it is in `apps/` and has a `dev` script.

To start only one app:

```sh
pnpm --filter @flowdock/backend dev
```

PostgreSQL is not part of `pnpm dev`. It runs in Docker and starts with `docker compose up -d`.

## How the browser reaches the backend

In the browser, the operations app calls the backend through `/api`. Vite passes `/api/health` on to `/health` on the backend, so the browser talks to one address only.
