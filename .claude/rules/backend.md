---
paths:
  - "apps/backend/**"
---

# Backend

The domain rules and import rules are in `typescript.md`.

## Layers

- **HTTP** (Hono): validates the input, calls a function, turns the result into a response. No business rules here.
- **Domain** (`src/domain/`): business rules as functions. Never knows about HTTP or the database.
- **Data access** (Drizzle): reads and writes PostgreSQL. No business rules here.

A route may call the data access and the domain. The domain calls neither. A business rule that ends up in a route or a query moves to the domain.

Before writing a business rule, find it in docs/domain/business-rules.md. If it isn't there or is unclear, ask Elton. Don't make one up.

## Routes

The API style is in docs/architecture/architecture-decisions/ADR-013-rest-api-with-hono-rpc-client.md.

- URLs name resources in the plural, with the terms from docs/domain/domain-language.md: `/reservations/42`, `/rental-locations`. No verbs in a URL.
- Always pass the status code: `c.json(reservation, 201)`. The typed client reads it.
- Chain routes on one `Hono` instance (`new Hono().get(...).post(...)`). Separate `app.get(...)` statements lose their types, and `AppType` with them.
- Every route with input validates it with Zod. A route never trusts a type alone.
- A broken business rule is an expected result, not an exception. The domain returns it and the route chooses the status code.
- Never send an internal error message, a stack trace or SQL to the client.

## Types for the frontends

`package.json` exports only the type of `src/app.ts`. Never export anything a frontend can run.

## Tests

- Test a business rule in the domain, without HTTP. Include the edges of the rule, not only the normal case.
- Test a route with `app.request('/health')`, without starting a server: the status codes, the validation and the shape of the answer.
