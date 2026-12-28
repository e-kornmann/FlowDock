# ADR-015 — Drizzle for data access and migrations

**Date:** 2026-11-30  
**Status:** Accepted

---

## Context

The backend stores its data in PostgreSQL ([ADR-002](ADR-002-postgresql-over-mongodb.md)). The first slice of Phase 2 needs a schema, a migration and a query.

There are three levels of tooling to choose from:

- **A driver** sends SQL strings and returns rows. All SQL and all result types are written by hand.
- **A query builder** writes SQL as TypeScript, so the compiler checks table and column names.
- **An ORM** also owns the schema: tables are defined in one place, and migrations are generated from it.

A migration is a file that moves the database from one version to the next. Committed in order, the migrations are the history of the database.

The choice must fit the accepted ADRs: no classes in the domain ([ADR-011](ADR-011-model-the-domain-with-types-and-functions.md)), only erasable syntax because Node strips the types ([ADR-014](ADR-014-node-type-stripping.md)), and business logic independent from frameworks ([principles.md](../principles.md)).

---

## Decision

The backend uses Drizzle ORM, with node-postgres (`pg`) as the driver.

- **The schema** is defined in TypeScript with Drizzle's table functions, in the backend's data-access layer.
- **Migrations are SQL files**, generated with `drizzle-kit generate`, then read, reviewed and committed. `drizzle-kit push`, which changes the database without a file, is not used.
- **The domain keeps its own types.** Drizzle's row types stay in the data-access layer, and mapping functions turn rows into domain types and back.
- **Queries** use Drizzle's SQL-like API. When the builder makes a query harder to read than SQL, raw SQL through Drizzle's `sql` template is fine.
- **Version 1.0:** flowdock™ starts on Drizzle 1.0. That means the stable release if it is out by then, and otherwise the latest release candidate, pinned exactly (see `.claude/rules/dependencies.md`).

---

## Rationale

**The gate**

Plain SQL, Kysely and Drizzle solve the problem. Prisma does too, but its own schema language and generated client hide the SQL that reaches the database. TypeORM and MikroORM fail: they are built on decorators and classes, which ADR-014 and ADR-011 rule out.

**The tie-breaker**

Among the options that pass, the [ground rules](../../about/flowdock.md#ground-rules) let learning value and the job market decide:

- Drizzle stays close to SQL. A query reads almost like the SQL it produces, and every migration is a readable SQL file. SQL is learned along the way, not hidden.
- Weekly npm downloads grew 4.7 times from November 2024 to November 2025, against 2.7 times for Kysely and 2.4 times for Prisma.

**The fit**

- It returns plain objects and works with functions, as ADR-011 requires.
- The schema is ordinary TypeScript and runs with Node type stripping.
- Keeping row types out of the domain means a table change doesn't reach the business rules unnoticed.

**Version 1.0**

Version 1 replaces parts of the 0.x API, mainly relational queries. Starting on 0.x means a certain migration later. Starting on a release candidate means possible small breaks, contained by pinning and deliberate upgrades.

---

## Consequences

### Positive

- Type-checked queries without losing sight of the SQL.
- The database's history is a readable series of SQL files in git, reviewed like code.
- The domain stays independent of the database schema.
- Raw SQL remains available when it is clearer.

### Negative

- Drizzle is younger than Prisma and not yet at 1.0. A release candidate can still change between versions.
- The mapping between rows and domain types is extra code.
- Generated migrations must be read before they are committed. A rename, for example, can come out as dropping one column and adding another.
- Prisma is still the larger name in job adverts.

---

## Alternatives Considered

### Plain SQL with a driver and a migration tool

Advantages:

- The most direct way to learn SQL. No abstraction at all.

Reason not chosen:

Result types and repetitive code are all written by hand, and nothing checks a column name before runtime.

### Kysely

Advantages:

- Type-safe and reads like SQL, without owning the schema.

Reason not chosen:

Migrations are written by hand and the database types are generated with a separate tool. Drizzle offers the same closeness to SQL with the schema and migrations included, and it grows faster.

### Prisma

Advantages:

- The best known TypeScript ORM. Schema, generated client and migrations in one tool.

Reason not chosen:

Its own schema language and a generated client hide the SQL. You learn Prisma rather than the database.

### TypeORM or MikroORM

Advantages:

- Mature ORMs with a long history.

Reason not chosen:

They fail the gate. Their decorators can't run with Node type stripping, and their entity classes go against ADR-011.
