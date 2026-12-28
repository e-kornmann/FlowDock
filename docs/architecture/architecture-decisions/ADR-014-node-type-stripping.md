# ADR-014 — Run the backend with Node type stripping

**Date:** 2026-11-30  
**Status:** Accepted

---

## Context

The backend is written in TypeScript. Until recently Node only ran JavaScript, so a TypeScript backend needed a compile step to JavaScript, or a loader that translates on the fly.

Since v24.12 and v25.2, Node can strip types itself, and the feature is stable. Node replaces every piece of TypeScript with spaces and runs what remains as JavaScript. It doesn't translate anything and doesn't check types.

That only works for erasable syntax: TypeScript that can be removed while leaving valid JavaScript that behaves the same. Features that generate JavaScript, such as enums, parameter properties, runtime namespaces and decorators, cannot run this way.

How the backend runs decides what the development setup and the Docker image look like.

---

## Decision

The backend runs its TypeScript directly with Node type stripping, with no build step.

- In development: `node --watch src/server.ts`. In the Docker image: `node src/server.ts`.
- Node 24 LTS or newer.
- Only erasable syntax. The TypeScript settings enforce it:
  - `erasableSyntaxOnly`: flags enums and other syntax that generates code.
  - `verbatimModuleSyntax`: type-only imports must say `import type`, so Node can remove them.
  - `allowImportingTsExtensions` with `noEmit`: relative imports end in `.ts`, and `tsc` only checks.
  - `module: nodenext`: TypeScript follows Node's module rules.
- Import aliases use Node's subpath imports in `package.json` (`#domain/...`), because Node ignores `tsconfig.json` and its `paths`.
- Types are checked separately with `tsc --noEmit`, in the editor, as a `typecheck` task through Turborepo ([ADR-010](ADR-010-monorepo-with-pnpm-and-turborepo.md)), and in CI from Phase 4.

The frontends are built by Vite, which strips types in the same way. This ADR covers only how Node runs the backend.

---

## Rationale

- **No build step and no extra tool.** What runs is the file we wrote. Node even watches for changes itself.
- **What runs is what you read.** Types become spaces of the same length, so stack traces point to the right line and column without source maps.
- **The restrictions cost little.** An `as const` array with a derived union type replaces an enum. ADR-011 already removes classes from the domain, and Hono ([ADR-012](ADR-012-hono-as-backend-framework.md)) needs no decorators.
- **The same model as the frontend.** Vite also strips types without checking them, and leaves checking to the editor and `tsc`.
- With the tie-breaker from the [ground rules](../../about/flowdock.md#ground-rules): a new Node capability most developers haven't used yet, and it teaches how Node resolves modules.

---

## Consequences

### Positive

- One less tool in development and in the Docker image.
- Stack traces match the source.
- The Docker image needs no build stage for the backend.
- `tsc` is reduced to checking, and TypeScript 7 makes that fast.

### Negative

- Enums, parameter properties, runtime namespaces and decorators are not available. Libraries that depend on decorators, such as NestJS or some ORMs, are ruled out.
- Node doesn't check types. Code with a type error still runs. Forgetting the type check means an error only shows up in the editor or in CI.
- Imports need explicit `.ts` extensions, and type-only imports must say `import type`.
- `tsconfig.json` aliases don't work. Subpath imports are a pattern to learn.
- Node won't strip types inside `node_modules`. Workspace packages that ship TypeScript source must resolve to a path outside it. This is verified in the week 4 scaffold.
- Requires Node 24 LTS or newer everywhere the backend runs.

---

## Alternatives Considered

### Compile with `tsc` and run the output

Advantages:

- The classic setup. Every TypeScript feature works.

Reason not chosen:

A build step and a `dist/` folder, in development and in Docker, for features flowdock™ doesn't want anyway. What runs is not the file we wrote, and stack traces need source maps.

### A loader such as `tsx`

Advantages:

- Runs `.ts` directly, and every TypeScript feature works.

Reason not chosen:

An extra tool between Node and our code, solving a problem Node now solves itself.

### Node with `--experimental-transform-types`

Advantages:

- Node also translates enums and parameter properties.

Reason not chosen:

Still experimental. It brings back the features we have chosen to avoid.
