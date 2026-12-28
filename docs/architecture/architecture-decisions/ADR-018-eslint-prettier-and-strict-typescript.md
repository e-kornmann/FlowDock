# ADR-018 — ESLint, Prettier and strict TypeScript

**Date:** 2026-12-28  
**Status:** Accepted

---

## Context

The week 4 scaffold creates the first code. Adding strict checks to an empty repository is free. Adding them later means fixing everything written before.

I work alone, so nobody else reviews my code by default. AI also writes part of it. Automatic checks catch mistakes that I might read past.

I already use ESLint and Prettier in other projects. Those settings were agreed with a team, and some rules are switched off there, such as the ban on `any`.

---

## Decision

Three tools, each with its own job:

- **TypeScript** checks types.
- **ESLint** finds probable mistakes.
- **Prettier** decides how code looks. ESLint gets no formatting rules.

There is one `eslint.config.js`, one `prettier.config.js` and one `tsconfig.base.json` at the root. Each app extends the base with only what it needs itself.

**ESLint**

- The `strictTypeChecked` and `stylisticTypeChecked` sets of typescript-eslint. They ban `any` and flag a promise that nobody waits for.
- `switch-exhaustiveness-check`: a `switch` over a union type must handle every case.
- `consistent-type-definitions`: `type` instead of `interface`.
- `eqeqeq`: always `===`.
- An unused variable is an error, unless its name starts with `_`.
- In domain folders: no imports of Hono, Zod or Drizzle, no classes and no `Date` ([ADR-011](ADR-011-model-the-domain-with-types-and-functions.md), [ADR-016](ADR-016-store-moments-in-utc-calculate-in-hub-time.md)).
- The React rules (`react-hooks`, `react-refresh`) apply to the frontends only.
- Warnings fail the check too, and so does a disable comment that is no longer needed.

**Prettier**

Single quotes, a line width of 150, no parentheses around a single arrow function parameter, LF line endings. Everything else is the default. Markdown is left out.

**TypeScript**

- `strict`, plus `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`, `noImplicitReturns`, `noFallthroughCasesInSwitch`, `noUnusedLocals`, `noUnusedParameters` and `noUncheckedSideEffectImports`.
- The settings [ADR-014](ADR-014-node-type-stripping.md) requires.
- TypeScript stays on 6.0 until typescript-eslint supports 7.

---

## Rationale

- **The rules match the domain.** Statuses are union types ([ADR-011](ADR-011-model-the-domain-with-types-and-functions.md)). When a status is added, the exhaustiveness check points to every `switch` that doesn't handle it yet.
- **Agreements become checks.** The domain boundary no longer depends on someone, or an AI, remembering it.
- **Forgotten promises are expensive in a backend.** A database write that nobody waits for can fail without anyone noticing.
- **ESLint and Prettier are familiar.** Week 4 already brings many new tools.

---

## Consequences

### Positive

- Many mistakes show up in the editor, before the code runs.
- Formatting is never a discussion or a noisy diff.
- Every app follows the same rules.

### Negative

- Strict rules slow me down at first, and some errors are hard to read.
- Two tools and several packages, where Biome is one.
- Rules that use type information make linting slower.
- No TypeScript 7 yet, so type checking doesn't get its speed. typescript-eslint 8 supports TypeScript below 6.1.

---

## Alternatives Considered

### Biome

Advantages:

- One fast tool and one config file for linting and formatting.

Reason not chosen:

Its rules that use type information are fewer and newer than those of typescript-eslint, and those are the rules that matter most here. It would also be one more new tool in week 4.

### Copy the team setup unchanged

Advantages:

- Already proven in daily use.

Reason not chosen:

It is looser, because a team had to agree on it. It allows `any`, and it has formatting rules in ESLint that Prettier already covers.

### TypeScript 7 for type checking, TypeScript 6 for linting

Advantages:

- Fast type checking now.

Reason not chosen:

Two versions of TypeScript can disagree about the same code. flowdock™ is too small to notice the speed.
