# ADR-013 — REST API with the Hono RPC client

**Date:** 2026-11-30  
**Status:** Accepted

---

## Context

[ADR-005](ADR-005-separate-frontend-and-backend-services.md) says the apps talk to the backend over HTTP, and that this requires an API contract between them. It doesn't say in which style.

The operations app and the backend must agree on what each request and response looks like. When they disagree, the bug only shows up at runtime.

Two learning goals point the same way: understanding what happens after `fetch("/api")`, and designing an API. Later phases add clients that are not the operations app: the customer app in Phase 5, possibly in Next.js ([ADR-004](ADR-004-react-over-nextjs.md)), and the LLM assistant in Phase 7.

The backend uses Hono ([ADR-012](ADR-012-hono-as-backend-framework.md)).

---

## Decision

The backend offers a REST API with JSON. TypeScript clients call it through the Hono RPC client.

- **We design the API.** Resources get their own URLs (`/reservations/42`), HTTP methods carry their meaning (`GET`, `POST`, `PATCH`, `DELETE`), and every route chooses its status codes explicitly.
- **Zod validates the input** of every route, through Hono's validator middleware. Zod checks the shape of a request. Business rules stay in the domain ([ADR-011](ADR-011-model-the-domain-with-types-and-functions.md)).
- **The typed client.** The backend exports the type of its routes (`AppType`). The operations app creates its client with `hc<AppType>()` and gets typed requests and responses with no code generation.
- Only a type crosses from the backend to the operations app. No runtime code is shared.

---

## Rationale

- **HTTP stays visible.** URLs, methods, status codes and JSON responses are ours to design, readable in the browser's Network tab and callable with `curl`.
- **Type safety from end to end.** A change to a route shows up as a type error in the operations app, the main appeal of tRPC, without its own protocol.
- **Nothing extra to maintain.** The types come from the routes themselves. No contract package and no generated code.
- **Open to every client.** A non-TypeScript client sees an ordinary REST API.
- **Zod is already known.** Custom error messages from the schemas can be returned to the client as they are.

---

## Consequences

### Positive

- One source for the API's types: the routes.
- REST and HTTP knowledge that transfers to any framework and any job.
- Requests are readable while debugging.
- Public data can use standard HTTP caching in Phase 5.
- A contract package or OpenAPI can be added later without changing the routes.

### Negative

- The operations app depends on a type from the backend app. Shared code otherwise goes into `packages/` ([ADR-010](ADR-010-monorepo-with-pnpm-and-turborepo.md)). This is a type-only exception and should stay one.
- The typed client exists only for TypeScript clients in the monorepo. Others get no generated types until a contract or OpenAPI exists.
- Type inference across many routes can get slow. TypeScript 7 reduces that cost.
- Designing good URLs and choosing the right status codes is work that tRPC would have done for us.

---

## Alternatives Considered

### tRPC

Advantages:

- Types shared from end to end, with no contract to maintain.
- Calling the backend feels like calling a function.

Reason not chosen:

It hides HTTP. tRPC chooses the URLs and status codes, wraps every response in its own format, and batches several calls into one request by default. Clients outside TypeScript and HTTP caching become awkward, and Hono's routing would go unused.

### REST with `fetch` and a shared contract package

Advantages:

- No dependency from the operations app on the backend's code.
- The contract is independent of how the backend is built.

Reason not chosen:

A contract package is another thing to keep in sync, while the Hono client gives the same type safety for free. It stays the route for later, if a client needs a contract independent of the backend.

### GraphQL

Advantages:

- Clients ask for exactly the data they need.

Reason not chosen:

A schema language, resolvers and a client library are much more complexity than two clients need.
