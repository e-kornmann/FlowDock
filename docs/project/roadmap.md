# Roadmap

Each phase introduces new technology only when flowdock™ needs it. Why the project exists and what I want to learn: [flowdock.md](../about/flowdock.md).

**Current phase:** 1, Foundation

---

## Phases

| Phase | Focus | Status |
| --- | --- | --- |
| 0. Discovery & Design | Vision, domain language, business rules, domain model, ADRs, diagrams. No code. | Done |
| 1. Foundation | Repository structure, TypeScript setup, PostgreSQL in Docker for local development, empty frontend and backend apps. No features. | Current |
| 2. Core domain | Customers, Reservations, Reservation Lines, Products, Participants. No login, no payments, no AI. | Next |
| 3. Operations | Hubs, Rental Locations, Assets and Allocation, Drivers, Incidents, Transactions. | Planned |
| 4. Platform | Every service in Docker Compose, reverse proxy, health checks, logging, CI/CD with GitHub Actions, deployments. | Planned |
| 5. Customer app | The public reservation app ([ADR-004](../architecture/architecture-decisions/ADR-004-react-over-nextjs.md)): find a rental location, check availability, book and pay. Payments come in here. Design quality is the bar, see the design track. | Planned |
| 6. Cloud | Kubernetes, Helm, secrets, ingress, autoscaling. | Planned |
| 7. Intelligence | Weather data, demand forecasting, smarter logistics, an LLM assistant for staff. | Planned |

### AI workflow track

This track runs alongside the phases: after each phase, the Claude setup improves too.

| With phase | Claude setup |
| --- | --- |
| 0 | `CLAUDE.md`, `settings.json`, documentation, comments, commits and secrets rules, skills: `architecture-review`, `update-docs`, `new-adr` |
| 1 | Path-scoped rules for backend, frontend and database code. Install the `frontend-design` skill (Anthropic, user level) when the operations app is scaffolded |
| 2 | A feature workflow skill: read the docs, ask, design, implement, test, review, update docs. Try the superpowers `brainstorming` skill (user level) for designing features before code |
| 3 | A reviewer agent that critiques code and architecture but writes no code |
| 4 | A platform agent for Docker, CI and deployments |

### Design track

The customer app is my [showcase](../about/flowdock.md#showcase). Its design starts long before its code, so it has time to become really good.

| With phase | Design |
| --- | --- |
| 1 | Brand basics: logo, colours, typography. The operations app uses them too. |
| 2 | Customer journey: how a customer finds a rental location, picks products, adds participants and books. First wireframes. |
| 3 | Design system and a clickable high-fidelity prototype. Test it with a few real people. |
| 4 | Every screen and state (loading, empty, error, sold out), mobile first. Ready to build. |
| 5 | Build it, then polish: accessibility, performance, details. |

---

## Next six weeks

Pace assumption: a few sessions per week alongside a full-time job. Adjust the dates to reality, not the other way around.

| Week | Dates | Goal | Status |
| --- | --- | --- | --- |
| 1 | 9–15 Nov | **Close Phase 0.** The docs are restructured and consistent, open domain questions are decided or explicitly deferred, and an implementation-readiness review has passed. | Done |
| 2 | 30 Nov–6 Dec | **Foundation decisions.** ADRs for repository structure (monorepo or not, package manager), backend framework and data access, including how times are stored. | Done, 30 Nov |
| 3 | 7–13 Dec | **Docker basics through flowdock™.** PostgreSQL running in Docker Compose for local development. Learn images, containers, volumes and networks. | Planned |
| 4 | 14–20 Dec | **Scaffold.** Backend API with a health endpoint, Vite operations app, shared TypeScript and lint setup. The remaining path-scoped Claude rules, for backend, frontend and database code. Two decisions come first: the test framework (Vitest, Jest or `node:test`), because weeks 5 and 6 need tests, and lint and format (ESLint with Prettier, or Biome), so the code is consistent from the first file. | Planned |
| 5 | 21–27 Dec | **First Phase 2 slice.** Products, plus Rental Locations as reference data: schema, migration, read endpoint, tests. | Planned |
| 6 | 28 Dec–3 Jan | **First business rule in code.** Create a reservation with reservation lines and enforce the rental duration rule in framework-independent domain logic with unit tests. Retrospective, then update this roadmap. | Planned |

---

## This week: 30 November–6 December

**Goal:** the Foundation decisions are recorded as ADRs, so week 3 and 4 can build without stopping to choose.

These are the decisions to make, with the alternatives and their costs. Each one becomes an ADR through `/new-adr`. Once a decision is made, its options move into the ADR and only a link stays here.

### 1 and 2. Repository structure and package manager

**Decided:** a monorepo with pnpm workspaces and Turborepo, see [ADR-010](../architecture/architecture-decisions/ADR-010-monorepo-with-pnpm-and-turborepo.md).

### 3. Backend framework

**Decided:** Hono, see [ADR-012](../architecture/architecture-decisions/ADR-012-hono-as-backend-framework.md).

### 4. API style

**Decided:** REST with JSON and the Hono RPC client, see [ADR-013](../architecture/architecture-decisions/ADR-013-rest-api-with-hono-rpc-client.md).

### 5. Data access and migrations

**Decided:** Drizzle, with migrations as SQL files, see [ADR-015](../architecture/architecture-decisions/ADR-015-drizzle-for-data-access-and-migrations.md).

### 6. How times are stored

**Decided:** moments in UTC as `timestamptz`, calculated in hub time with `Temporal`, see [ADR-016](../architecture/architecture-decisions/ADR-016-store-moments-in-utc-calculate-in-hub-time.md).

### 7. How the backend runs TypeScript

**Decided:** Node type stripping, see [ADR-014](../architecture/architecture-decisions/ADR-014-node-type-stripping.md).

### Added along the way

- How domain code is written: types and functions, see [ADR-011](../architecture/architecture-decisions/ADR-011-model-the-domain-with-types-and-functions.md).
- How tool versions are pinned: mise, see [ADR-017](../architecture/architecture-decisions/ADR-017-pin-tool-versions-with-mise.md).

All Foundation decisions are made.

### Brand basics

With the decisions done on 30 November, the rest of the week goes to the [design track](#design-track) for Phase 1: logo, colours and typography. The operations app will use them too.

Brand results live in [brand.md](../design/brand.md).

**Done when:**

- [x] All Foundation decisions are accepted ADRs
- [x] Node and pnpm run in the pinned versions locally
- [x] Logo
- [x] Colour palette
- [x] Typography

---

## Parked

Open questions live here and in this week's goal, nowhere else. Parked questions are deliberately left for later. When one is picked up, it moves into a week above, and the decision goes to its home (business rules, domain model or an ADR).

An item comes back only when its trigger happens, never just because it is on this list.

| Topic | Question | Where it stands | Comes back when |
| --- | --- | --- | --- |
| Shortage | What happens when a reservation line cannot be fully allocated before the [allocation deadline](../domain/business-rules.md#allocation-deadline)? Upgrade, contact the customer, or cancel with a cancellation reason? | New | Phase 3 (allocation) starts, or a line can't be fully allocated in practice |
| Spare equipment at rental locations | Should a rental location keep spare assets or parts (for example a spare battery or a spare SUP) so a breakdown doesn't need a trip to the hub? | New | Incidents show that breakdowns often need a trip to the hub |
| Alcohol and age | Consumables such as Aperol have no age rule, but Dutch law sets 18 as the minimum age. Do consumable lines need participant assignments too? | New | Consumables can be booked with a reservation in code (Phase 2) |
| Consumable stock | Tracking stock for drinks and food. | Deferred, see [ADR-006](../architecture/architecture-decisions/ADR-006-reserve-products-not-assets.md) | Consumables run out at a rental location |
| Asset transport | Transport between hub and rental location as its own concept. | Deferred, see [domain-model.md](../domain/domain-model.md#hub) | We need to track who transported which asset and when |
| Service separation | Should the backend be split into separate services beyond the frontend and backend split of [ADR-005](../architecture/architecture-decisions/ADR-005-separate-frontend-and-backend-services.md)? | New | Part of the backend needs to scale or deploy on its own |
| eFoil | Add an eFoil (electric hydrofoil board) as a product? It needs its own minimum age, maybe instruction before the first ride, and its battery may not last the minimum rental duration. | New | Products become reference data in code (week 5) |
| Turnaround buffer | How long is the [turnaround buffer](../domain/business-rules.md#reservation-availability) per asset type? Charging a motor kit may take much longer than checking a board. | New | Availability is implemented in code |
| Reservation status | When is a reservation "confirmed": when it is made, or after payment? | New | Reservations are built in code (Phase 2) |
| Asset status | The [status list](../domain/business-rules.md#asset-management) mixes physical state, location and planning, while an asset can be allocated for Saturday and in use on Friday. | New | Phase 3 (allocation) starts |
| Contact details | Which contact details are stored for the customer, and for the participant who provides them when the customer stays ashore? | New | Customers and Participants are built in code (Phase 2) |
| Review leftovers | Small doc fixes from the 11 November architecture review: capacity as a consequence in ADR-008, the availability check through business logic in diagram 03, an Asset → Incident edge in diagram 02, and a Customer definition that covers reservations made by operations. | New | Phase 2 starts |
| Allocation properties | Do allocations need their own properties, such as status, time or who made them? | Deferred | Phase 3 (allocation) starts |
| Domain layers | Customer, operational and financial layers as architectural boundaries. | Exploratory, see [04_domain-layers.md](../architecture/diagrams/04_domain-layers.md) | Implementation shows where the real boundaries are |
| Shared domain package | Should business rules move from the backend into a shared package, so a frontend can use the same rule? | Backend for now, see [ADR-010](../architecture/architecture-decisions/ADR-010-monorepo-with-pnpm-and-turborepo.md) | A frontend needs the same rule for instant feedback |
| Independent API contract | Should the API get a contract that doesn't depend on the backend code, as OpenAPI or a `packages/api-contract`? | Not needed: TypeScript apps get their types from the routes, see [ADR-013](../architecture/architecture-decisions/ADR-013-rest-api-with-hono-rpc-client.md) | A client outside TypeScript, or the customer app needs a contract of its own |
| Workflow automation (n8n) | Should flowdock™ use n8n for automations around the backend, such as confirmation emails, driver notifications, weather alerts or AI agent workflows? It may only call the backend API and react to its events, never hold business rules. | New | flowdock™ needs to react to events with messages or integrations with external tools, at the latest in Phase 7 |
| Automated dependency updates | Should a bot such as Renovate or Dependabot open a pull request for every new dependency version, instead of checking by hand? | Checked by hand, see `.claude/rules/dependencies.md` | CI runs on every pull request (Phase 4) |
| Content management | Should the customer app get a headless CMS such as Sanity for editorial content: rental location pages, photos, FAQ? It may only hold editorial content, linked by ID, never a copy of domain data such as products, prices or availability. | New | The customer app design (design track, Phase 2–3) shows which content non-developers need to edit |
| Status colours | Which colours show an error, a warning and success? The brand palette has no warm colour, so these need to be chosen separately. | New | The first operations app screen shows an error or a status, or the design system starts (Phase 3) |
| Customer app language | Is the customer app in Dutch, English or both? The business serves Dutch day-trippers, but the app is also the [showcase](../about/flowdock.md#showcase) for an international audience. The slogan of the customer brand follows from this choice. | New | The customer journey (design track, Phase 2) starts, or the slogan is chosen |
