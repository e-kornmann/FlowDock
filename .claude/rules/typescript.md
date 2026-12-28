---
paths:
  - "**/*.{ts,tsx}"
---

# TypeScript

## Domain code

The reasoning for these rules is in the ADRs they link to.

- Domain concepts are types with plain data, and business rules are functions. No classes in the domain. See docs/architecture/architecture-decisions/ADR-011-model-the-domain-with-types-and-functions.md.
- The domain imports no framework or library: no Hono, no Zod, no Drizzle. Hono stays in the HTTP layer and Drizzle in the data-access layer (ADR-012, ADR-015).
- Times are `Temporal` values, never `Date`, in the domain. See docs/architecture/architecture-decisions/ADR-016-store-moments-in-utc-calculate-in-hub-time.md.

## Where types live

- A type lives next to the code it belongs to. A domain type goes in its domain folder, for example `domain/reservation-line/reservation-line.ts`. API types come from the routes (ADR-013).
- Generic helper types, which belong to no single concept, live together in one folder per app: `src/type-helpers/`. When a second app needs one, it moves to `packages/type-helpers` (ADR-010).
- There is no central folder for all the types in the codebase.

## Helper types

Use generic helper types where they make a mistake impossible or remove repetition. Examples are `satisfies Record<Battery, string>` below, or a type that only a checking function can produce (ADR-011).

Write a new helper type when the same type pattern appears for the second time. Document it with `/** */` and a short example of its use.

A helper type must stay readable. If a reader has to take the type apart to understand what it allows, it is too clever: simplify it.

## Constants

A fixed set of values is an `as const` array, and its type is derived from it:

```ts
export const BATTERIES = ['12v', '15v'] as const;
export type Battery = (typeof BATTERIES)[number];
```

When each value needs a label or other data, use an object that `satisfies` a `Record` over the type, so a new value without a label is a compile error:

```ts
const BATTERY_LABELS = {
  '12v': '12 volt',
  '15v': '15 volt',
} as const satisfies Record<Battery, string>;
```

At the API edge, Zod schemas are derived from the domain constants: `z.enum(BATTERIES)`. Write a Zod schema first, with `z.infer` for its type, only for values that exist only at the API edge, such as a query parameter.

## Files

Prefer more small files over one large file. One concept per file: when a file holds two things that can change independently, split it.

Name a file after what it holds, such as `rental-duration.ts`, never `helpers.ts` or `utils.ts`.

## Developer experience

Write code that is easy to use correctly:

- A function with more than two parameters, or with two parameters of the same type, takes one object: `createReservation({ customerId, lines })`.
- An error message says what went wrong and what to do about it.

How to document types instead of commenting code is in `comments.md`.

## Erasable syntax

The backend and the shared packages run through Node type stripping. The reasoning is in docs/architecture/architecture-decisions/ADR-014-node-type-stripping.md.

- No enums, parameter properties, runtime namespaces or decorators.
- Relative imports end in `.ts`.
- Type-only imports use `import type`.
- Import aliases are subpath imports in `package.json` (`#domain/...`), not `paths` in `tsconfig.json`.
