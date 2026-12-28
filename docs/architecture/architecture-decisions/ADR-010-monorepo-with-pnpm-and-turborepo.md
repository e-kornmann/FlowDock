# ADR-010 — Monorepo with pnpm workspaces and Turborepo

**Date:** 2026-11-29  
**Status:** Accepted

---

## Context

Phase 1 creates the backend API and the operations app. Phase 5 adds the customer app ([ADR-004](ADR-004-react-over-nextjs.md)). The apps are separate services ([ADR-005](ADR-005-separate-frontend-and-backend-services.md)), but they share the API contract, TypeScript settings and lint rules.

The documentation and the Claude setup follow one rule: every fact has one home. Code that is spread over several repositories would split or copy them.

Two choices belong together here:

- Where the code lives: one repository or several.
- Which tools install dependencies, link the apps and packages, and run tasks such as build, test and lint across them. Dockerfiles and CI will use the same tools.

---

## Decision

flowdock™ is one repository, a monorepo. It holds every app, the shared packages, the documentation and the Claude setup.

- **pnpm workspaces** install dependencies and link the packages to each other.
- **Turborepo** runs tasks across the workspaces in dependency order, and caches their results.

Layout:

```
apps/
  backend/       Backend API
  operations/    Operations app
  customer/      Customer app, Phase 5
packages/        Code that more than one app uses, such as the API contract
docs/
```

- A package goes into `packages/` only when a second app needs it.
- Domain logic lives in the backend app, in a folder without framework imports. Frontends get the outcome of a business rule through the API, as ADR-005 makes the backend the central place for business rules.
- Each app defines its own tasks as scripts in its own `package.json`. `turbo.json` only describes how tasks depend on each other and what may be cached. No code generators.
- Each app keeps its own Dockerfile and is deployed on its own, as ADR-005 requires.

---

## Rationale

**One repository**

- The documentation and the Claude setup keep exactly one home.
- A change to an endpoint and to the app that calls it is one commit and one pull request.
- Apps share code by importing a workspace package. Nothing needs to be published or versioned.

**pnpm**

- Fast installs, mature workspaces.
- Strict: a package can only import dependencies it declares itself. Mistakes show up on the first install instead of in a Docker image or in CI.
- One tool to learn instead of the confusion between Yarn classic and Yarn Berry.

**Turborepo**

Plain pnpm workspaces would also solve today's problem. Turborepo is chosen with the tie-breaker from the [ground rules](../../about/flowdock.md#ground-rules): it teaches the build orchestration that larger codebases use, and the job market asks for it.

It still has a real job:

- Phase 4 brings CI. Turborepo can then run only the tasks affected by a change, and share its cache between CI runs.
- It can cut the repository down to what one app needs for a Docker build (`turbo prune`), so a Dockerfile doesn't copy the whole monorepo.

It also keeps complexity visible. Turborepo runs scripts we write ourselves and is configured in one file.

---

## Consequences

### Positive

- One home for code, documentation and the Claude setup.
- Changes across frontend and backend stay in one commit.
- Shared types without a published package.
- Undeclared dependencies fail early.
- CI and Docker builds can be limited to what changed.

### Negative

- Two tools to learn: pnpm workspaces and Turborepo.
- Until CI arrives in Phase 4, Turborepo has little to do. It is partly chosen for learning, and this ADR says so.
- pnpm is installed separately. It doesn't ship with Node.
- Dockerfiles have to deal with the root lockfile and the workspace packages, not only their own app folder.
- CI must be configured so that a change to one app doesn't rebuild everything.

---

## Alternatives Considered

### Plain pnpm workspaces, without Turborepo

Advantages:

- One tool less.
- Enough for two or three apps.

Reason not chosen:

It also solves the problem, so the tie-breaker decides. Turborepo teaches more and is easy to remove again, because it only runs our own scripts.

### Nx

Advantages:

- More features: code generators, plugins, rules that enforce boundaries between modules.
- Widely used in large organisations.

Reason not chosen:

Its strength is generators and plugins that write and wrap configuration. That hides what happens, which conflicts with learning how the tools underneath work. It is also much more than flowdock™ needs.

### A shared domain package from the start

Advantages:

- Backend and frontends use exactly the same business rules. A frontend can show a broken rule instantly, before anything is sent.

Reason not chosen:

No frontend needs that yet. Domain code would have to run in a browser too, and rules that a frontend can import invite logic that belongs in the backend. In a monorepo, moving the folder into a package later is cheap.

### Separate repositories

Advantages:

- Hard boundaries between apps.
- Independent releases.

Reason not chosen:

Shared types would need a published package with versions. The documentation and the Claude setup would be split or copied, which breaks the one-home rule.

### npm workspaces

Advantages:

- Ships with Node, nothing to install.

Reason not chosen:

Slower, with basic workspace support. It doesn't catch undeclared dependencies.

### Yarn

Advantages:

- Mature workspaces.

Reason not chosen:

Two very different versions (classic and Berry) cause confusion, and it offers nothing pnpm doesn't.

### Bun

Advantages:

- Very fast, and also a runtime.

Reason not chosen:

The backend runs on Node. Installing with Bun and running with Node adds a variable without solving a problem flowdock™ has.
