# ADR-019 — Vitest as the test framework

**Date:** 2026-12-28  
**Status:** Accepted

---

## Context

A change is done when there are tests ([Definition of Done](../../about/flowdock.md#definition-of-done)). The first code arrives in the week 4 scaffold, and the first business rule follows in week 6.

There are two kinds of code to test:

- The backend, which Node runs directly as TypeScript ([ADR-014](ADR-014-node-type-stripping.md)).
- The operations app, which Vite builds and which runs in a browser ([ADR-004](ADR-004-react-over-nextjs.md)).

---

## Decision

Every app and package uses Vitest.

- A test sits next to the code it tests: `rental-duration.ts` and `rental-duration.test.ts`.
- `describe`, `test` and `expect` are imported from `vitest`, not made available globally.
- Each app has its own `test` script. Turborepo runs them all ([ADR-010](ADR-010-monorepo-with-pnpm-and-turborepo.md)).
- Business rules are tested in the domain, with plain data and without mocks.

How tests use the database is not part of this decision.

---

## Rationale

- **One tool for the backend and the frontends.** One way to write, run and configure tests.
- **It fits the operations app.** Vitest is built on Vite and can use the same configuration as the app.
- **No extra setup for our TypeScript.** ES modules, `.ts` imports and the subpath imports from ADR-014 (`#domain/...`) work without configuration.
- **It is familiar.** I use it in other projects, and week 4 already brings many new tools.

---

## Consequences

### Positive

- Tests can be written from the first file.
- Watch mode reruns only the tests affected by a change.
- `describe`, `test` and `expect` work much like they do in Jest, so the knowledge transfers.

### Negative

- The backend gets Vite as a development dependency, only for its tests.
- Backend tests are translated by Vite, while the real backend is run by Node. Vitest accepts an enum, for example, and Node doesn't. The type check catches that, through `erasableSyntaxOnly`.
- Vitest doesn't check types. A test with a type error can still pass, so `typecheck` has to cover test files too.

---

## Alternatives Considered

### `node:test` for the backend, Vitest for the frontends

Advantages:

- Backend tests run exactly as Node runs the backend in production.
- No test packages in the backend.
- Teaches what Node can do by itself.

Reason not chosen:

Two tools and two ways to write a test, while I switch between backend and frontend a lot. Shared packages would have to pick one. The type check already catches most of the difference between Vitest and Node.

### `node:test` everywhere

Advantages:

- Part of Node, so nothing to install.
- Runs the backend exactly as Node does in production.

Reason not chosen:

It doesn't know Vite, so the operations app would need a second test tool or extra setup for React components.

### Jest

Advantages:

- Around the longest, with many examples, and common in existing codebases.

Reason not chosen:

Its support for ES modules is still experimental, and it doesn't support Vite. It also needs an extra tool to read TypeScript.
