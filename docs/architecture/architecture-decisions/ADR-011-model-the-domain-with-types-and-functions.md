# ADR-011 — Model the domain with types and functions

**Date:** 2026-11-29  
**Status:** Accepted

---

## Context

In the coming weeks the first business rule moves into code: creating a reservation with reservation lines and enforcing the [rental duration](../../domain/business-rules.md#rental-duration) rule. Business logic stays independent from frameworks ([principles.md](../principles.md)) and lives in the backend ([ADR-010](ADR-010-monorepo-with-pnpm-and-turborepo.md)).

Before that code exists, we need a style for it. There are two common ways to write domain code in TypeScript:

- **Classes:** data and rules together. A `Reservation` object has methods such as `addLine()` that check the rules before they change anything.
- **Types plus functions:** data and rules apart. A `Reservation` is a plain type, and rules are functions that take a reservation and return a result.

Domain data crosses boundaries all the time. It travels as JSON over HTTP ([ADR-005](ADR-005-separate-frontend-and-backend-services.md)) and it is stored as rows in PostgreSQL.

---

## Decision

flowdock™ models its domain with types and functions.

- Domain concepts are TypeScript types that hold plain data, with no methods.
- Business rules are functions. They don't change their input. They return a result or new data.
- When a rule must not be skipped, a type enforces it. The function that checks the rule returns its own type, for example a validated reservation line, and functions that need checked data accept only that type.
- No classes for domain concepts, and no classes that only group static functions. A file groups related functions.

Using classes from libraries, such as a database pool or `URL`, is always allowed. flowdock™ writes its own classes only outside the domain, where a library or the language requires one, such as error types or a React error boundary.

---

## Rationale

- Plain data goes to and from JSON and database rows unchanged. There is no conversion between objects and data at every boundary.
- A function that only takes data and returns data can be tested without any setup. That keeps the unit tests for business rules small.
- Without classes there is nothing for a framework to hook into, which keeps business logic independent from frameworks.
- It fits the TypeScript and React ecosystem, and the way Elton already writes TypeScript.
- Types carry the guarantees that a class would guard with methods, and they are checked by the compiler.

---

## Consequences

### Positive

- Simple unit tests for business rules.
- No mapping layer between domain objects, JSON and the database.
- Business rules read as named functions in their own files.
- The compiler enforces rules that a class would enforce at runtime.

### Negative

- Nothing in the language ties data to its rules. Code can build a reservation without calling the rule. Types that only the checking function can produce close most of that gap. Review closes the rest.
- Types that only one function can produce are a pattern to learn.
- Most DDD books show classes with behaviour, in Java or C#. Their examples need translating.
- Returning new data instead of changing it means copying. At flowdock™'s scale that cost doesn't matter.

---

## Alternatives Considered

### Classes with behaviour

Advantages:

- The classic DDD style: an object guards its own rules, and changing it without the checks is impossible.
- Matches most DDD literature.

Reason not chosen:

Every boundary would need to turn JSON and database rows into objects and back again. That is more code with no business value, and it goes against the TypeScript ecosystem flowdock™ is built in.

### Classes for central concepts, types for the rest

Advantages:

- Strong protection where it matters most, for example for a reservation.

Reason not chosen:

Two styles in one domain means deciding for every concept which style it gets. Types can provide most of that protection without a second style.

---

## Related Concepts

- Reservation
- Reservation Line
