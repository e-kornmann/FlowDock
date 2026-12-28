# ADR-012 — Hono as the backend framework

**Date:** 2026-11-30  
**Status:** Accepted

---

## Context

The backend API ([ADR-005](ADR-005-separate-frontend-and-backend-services.md)) has to receive HTTP requests, route them to the right code, read and validate input, and send responses. Writing that on bare `node:http` means building routing and error handling ourselves, which is plumbing rather than the learning flowdock™ is after.

Business logic stays independent from frameworks ([principles.md](../principles.md)). It lives in the backend, in a folder without framework imports ([ADR-010](ADR-010-monorepo-with-pnpm-and-turborepo.md)), and is written as types and functions ([ADR-011](ADR-011-model-the-domain-with-types-and-functions.md)). The framework therefore lives at the edge: it turns HTTP into function calls and results back into HTTP.

The backend runs TypeScript through Node type stripping ([ADR-014](ADR-014-node-type-stripping.md)), so the framework must work with erasable syntax only.

---

## Decision

The backend API uses Hono, running on Node through its Node adapter (`@hono/node-server`).

- A route stays thin: it validates the input, calls a domain function and turns the result into an HTTP response.
- Hono is imported only in the HTTP layer. The domain folder never imports it.
- Middleware such as logging or CORS is added explicitly, one function at a time.

---

## Rationale

**The gate**

Express, Fastify and Hono all solve the problem. NestJS does not pass: it is built on decorators, which are not erasable syntax and cannot run with Node type stripping. It also expects classes throughout, against ADR-011, and its modules and dependency injection hide what happens.

**The tie-breaker**

Among the three that pass, the [ground rules](../../about/flowdock.md#ground-rules) let learning value and the job market decide:

- Hono is built on the web standard `Request` and `Response`, the same objects `fetch` uses in the browser. The learning goal "what happens after `fetch("/api")`" becomes literal: the frontend builds a request, and the backend receives the same kind of object.
- It is small and explicit. A route is a function that takes a request and returns a response, and nothing is hidden behind configuration.
- It is TypeScript first, and its typed client makes end-to-end types possible without hiding HTTP ([ADR-013](ADR-013-rest-api-with-hono-rpc-client.md)).
- It is the fastest growing of the four. Its weekly npm downloads grew more than eightfold from November 2024 to November 2025, while Express, Fastify and NestJS each grew by about 40%.
- It runs on Node, Bun, Deno and edge platforms. flowdock™ needs only Node now, but later phases keep the option.

---

## Consequences

### Positive

- Frontend knowledge of `Request`, `Response` and `fetch` carries straight over to the backend.
- Thin routes keep business rules in the domain, where they can be tested without HTTP.
- Works with Node type stripping, with no build step.
- Enables the typed client of ADR-013.

### Negative

- A smaller ecosystem than Express or Fastify. Sometimes we build or search longer for something that exists ready-made elsewhere.
- Running on Node needs an adapter, one extra package between Node and Hono.
- Hono prescribes no structure. Where routes, middleware and the HTTP layer live is ours to decide, guided by ADR-010 and ADR-011.
- Hono grows fastest but is young. Express and NestJS sit in far more existing codebases, and job adverts follow existing codebases, so fewer adverts name Hono for now. The HTTP and web standards knowledge transfers to any framework.

---

## Alternatives Considered

### Express

Advantages:

- The best known Node framework, with the largest ecosystem and the most job adverts.

Reason not chosen:

An older design, with no built-in types or validation. It teaches the least of the three, so the tie-breaker goes elsewhere.

### Fastify

Advantages:

- Mature, fast, with schema validation and TypeScript support built in.

Reason not chosen:

A strong choice that also passes the gate. Hono's web standard model teaches more for a frontend developer learning the backend, and its typed client fits ADR-013.

### NestJS

Advantages:

- Structure out of the box: modules, controllers, dependency injection.
- Common in job adverts for larger organisations.

Reason not chosen:

It fails the gate. Its decorators cannot run with Node type stripping, it requires classes throughout, and it hides what happens behind abstractions.

### Bare `node:http`

Advantages:

- No dependency. Every detail is visible.

Reason not chosen:

Routing, body parsing and error handling would all be written by hand. That is plumbing, not a problem flowdock™ has.
