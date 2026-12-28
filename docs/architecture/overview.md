# flowdock™ Architecture Overview

## Purpose

This document describes how flowdock™ is structured. What flowdock™ is as a business is described in [vision.md](../project/vision.md).

The system manages:

- Customer reservations
- Rental products
- Physical assets
- Hubs
- Rental locations
- Drivers
- Operational incidents
- Financial transactions

The goal is to create a platform where customer interactions, operational workflows and fleet management are supported through a clear and maintainable architecture.

---

## High-level architecture

flowdock™ consists of multiple applications communicating with shared backend services.

See [High Level Architecture](diagrams/01_high-level-architecture.md).

---

## Repository

All applications, shared packages, the documentation and the Claude setup live in one repository, managed with pnpm workspaces and Turborepo. Domain logic lives in the backend. Layout and reasoning: [ADR-010](architecture-decisions/ADR-010-monorepo-with-pnpm-and-turborepo.md).

The Node and pnpm versions are pinned with mise: [ADR-017](architecture-decisions/ADR-017-pin-tool-versions-with-mise.md).

Code is checked with ESLint, Prettier and strict TypeScript settings: [ADR-018](architecture-decisions/ADR-018-eslint-prettier-and-strict-typescript.md). Tests run with Vitest: [ADR-019](architecture-decisions/ADR-019-vitest-as-test-framework.md).

---

## Customer application (future)

A public reservation platform where customers can:

- Browse rental locations
- View available products
- Create reservations
- Complete payments

Technology:

- Next.js (future)

Why the customer application is separate from the operations application: [ADR-004](architecture-decisions/ADR-004-react-over-nextjs.md).

---

## Operations application

An internal platform for operations and drivers.

Responsibilities:

- Reservation management
- Fleet management
- Asset tracking
- Driver operations
- Incident handling

Technology:

- React + Vite

---

## Backend API

The backend is the central point for business logic and data access.

Responsibilities:

- Business rules
- Authentication
- Authorization
- Reservation processing
- Asset allocation
- Data access

Multiple applications can communicate with the same backend through HTTP APIs.

Technology:

- Hono on Node: [ADR-012](architecture-decisions/ADR-012-hono-as-backend-framework.md)
- A REST API with JSON, with a typed client for the TypeScript apps: [ADR-013](architecture-decisions/ADR-013-rest-api-with-hono-rpc-client.md)
- TypeScript run directly by Node, without a build step: [ADR-014](architecture-decisions/ADR-014-node-type-stripping.md)

Domain code is written as types and functions, without classes: [ADR-011](architecture-decisions/ADR-011-model-the-domain-with-types-and-functions.md).

---

## Database

Technology:

- PostgreSQL: [ADR-002](architecture-decisions/ADR-002-postgresql-over-mongodb.md)
- Drizzle for data access, with migrations as SQL files: [ADR-015](architecture-decisions/ADR-015-drizzle-for-data-access-and-migrations.md)
- Moments stored in UTC, calculated in hub time: [ADR-016](architecture-decisions/ADR-016-store-moments-in-utc-calculate-in-hub-time.md)

For local development, PostgreSQL runs in Docker Compose. The setup is in [compose.yaml](../../compose.yaml).

Responsible for:

- Relational domain data
- Transactions
- Data consistency
- Persistence of business entities

---

## Architecture principles and decisions

- [Architecture Principles](principles.md)
- [Architecture Decisions](architecture-decisions/)