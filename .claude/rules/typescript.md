---
paths:
  - "**/*.{ts,tsx}"
---

# TypeScript

## Constants

A fixed set of values is an `as const` array, and its type is derived from it:

```ts
export const BATTERIES = ["12v", "15v"] as const;
export type Battery = (typeof BATTERIES)[number];
```

When each value needs a label or other data, use an object that `satisfies` a `Record` over the type, so a new value without a label is a compile error:

```ts
const BATTERY_LABELS = {
  "12v": "12 volt",
  "15v": "15 volt",
} as const satisfies Record<Battery, string>;
```

The domain never imports Zod. At the API edge, Zod schemas are derived from the domain constants: `z.enum(BATTERIES)`. Write a Zod schema first, with `z.infer` for its type, only for values that exist only at the API edge, such as a query parameter.

## Erasable syntax

The backend and the shared packages run through Node type stripping. The reasoning is in docs/architecture/architecture-decisions/ADR-014-node-type-stripping.md.

- No enums, parameter properties, runtime namespaces or decorators.
- Relative imports end in `.ts`.
- Type-only imports use `import type`.
- Import aliases are subpath imports in `package.json` (`#domain/...`), not `paths` in `tsconfig.json`.
