# Roadmap

Each phase introduces new technology only when FlowDock needs it. Why the project exists and what I want to learn: [flowdock.md](../about/flowdock.md).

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

| Week | Dates | Goal |
| --- | --- | --- |
| 1 | 9–15 Nov | **Close Phase 0.** The docs are restructured and consistent, open domain questions are decided or explicitly deferred, and an implementation-readiness review has passed. |
| 2 | 16–22 Nov | **Foundation decisions.** ADRs for repository structure (monorepo or not, package manager), backend framework and data access, including how times are stored. |
| 3 | 23–29 Nov | **Docker basics through FlowDock.** PostgreSQL running in Docker Compose for local development. Learn images, containers, volumes and networks. |
| 4 | 30 Nov–6 Dec | **Scaffold.** Backend API with a health endpoint, Vite operations app, shared TypeScript and lint setup. First path-scoped Claude rules. |
| 5 | 7–13 Dec | **First Phase 2 slice.** Products, plus Rental Locations as reference data: schema, migration, read endpoint, tests. |
| 6 | 14–20 Dec | **First business rule in code.** Create a reservation with reservation lines and enforce the rental duration rule in framework-independent domain logic with unit tests. Retrospective, then update this roadmap. |

---

## This week: 9–15 November

**Goal:** Phase 0 is closed. The repository is ready for Foundation work.

**Learning focus:** context engineering. Understand when information belongs in `CLAUDE.md`, a rule, a skill or `settings.json`, using this week's setup as the example.

1. **Re-entry.** The last commit was on 2 August. Re-read [domain-model.md](../domain/domain-model.md) and ADR-006, ADR-007 and ADR-008 before changing anything.
2. **Review and commit the restructure.** That covers `docs/about/`, this roadmap, `README.md`, `CLAUDE.md` and `.claude/` (rules, skills, settings). Suggested as two commits: `docs: restructure documentation ownership and add roadmap` and `chore(claude): add rules, skills and settings`.
3. **Run `/update-docs`.** Fix anything still stated in two places, broken links and stale references. Known item: "Drivers cannot modify reservation data." appears twice in [business-rules.md](../domain/business-rules.md).
4. **Decide the remaining domain questions**, or record them as deliberately deferred:
   - Does a Driver have a home Hub? Decided: yes, see [domain-model.md](../domain/domain-model.md#driver).
   - Do Allocations need their own properties yet? Deferred, see [Parked](#parked).
5. **Catch up the [learning journal](learning-journal.md).** Add an entry for the 29 July to 2 August work (Reservation Line, Allocation, Participant Assignment, the review workflow) and one for this week.
6. **Run `/architecture-review`** as the implementation-readiness check. Decide every question it raises. Phase 0 is closed when nothing blocking is left.
7. **Prepare week 2.** List the Foundation decisions, and for each one answer: why do we need it, what are the alternatives, and what do they cost? Don't decide yet.

**Done when:**

- [x] Restructure committed
- [x] `/update-docs` reports no duplicates or broken links
- [x] Domain questions decided or deferred in the docs
- [x] Learning journal up to date
- [x] `/architecture-review` has no blocking findings
- [x] Week 2 decision list written

---

## Next week: 16–22 November

**Goal:** the Foundation decisions are recorded as ADRs, so week 3 and 4 can build without stopping to choose.

These are the decisions to make, with the alternatives and their costs. Nothing is decided yet. Each one becomes an ADR through `/new-adr`.

### 1. Repository structure

**Why:** Phase 1 creates a backend and an operations app, and Phase 5 adds the customer app. They share types and tooling. Where the code lives decides how they share it.

| Option | Good | Costs |
| --- | --- | --- |
| Monorepo: one repository with apps and shared packages | One clone, one change across frontend and backend, sharing types is easy | Workspace tooling to learn. Later, CI should only build what changed |
| Monorepo with a build tool (Turborepo, Nx) | Caching and task orchestration | Another tool, more than three apps need |
| Separate repositories | Hard boundaries, independent releases | Shared types need a published package. Docs and Claude setup get split or copied, which conflicts with one home for every fact |

### 2. Package manager

**Why:** it installs dependencies and runs the workspaces. Dockerfiles and CI will use it too.

| Option | Good | Costs |
| --- | --- | --- |
| npm | Ships with Node, nothing extra | Basic workspaces, slower installs |
| pnpm | Fast, good workspaces, strict about undeclared dependencies | One extra install. The strictness shows errors earlier, which is also a benefit |
| Yarn | Mature workspaces | Two very different versions (classic and Berry) cause confusion |
| Bun | Very fast, also a runtime | Younger. Bun for installing and Node for running adds a variable |

### 3. Backend framework

**Why:** the backend needs HTTP handling, routing and validation. The [principle](../architecture/principles.md#keep-business-logic-independent-from-frameworks) is that business logic stays independent from the framework, so the framework lives at the edge.

| Option | Good | Costs |
| --- | --- | --- |
| Express | Best known, huge ecosystem, minimal | Old design. No built-in types or validation |
| Fastify | Fast, schema validation and TypeScript support built in | A plugin system to learn |
| Hono | Small and modern, uses web standard requests and responses | Smaller ecosystem |
| NestJS | Structure out of the box: modules, dependency injection | Heavy abstractions and decorators that hide what happens. That conflicts with "do not hide complexity" |

### 4. API style

**Why:** [ADR-005](../architecture/architecture-decisions/ADR-005-separate-frontend-and-backend-services.md) says the apps talk to the backend over HTTP, but not in which style.

| Option | Good | Costs |
| --- | --- | --- |
| REST with JSON | Universal and on every job. Fits the learning goal "what happens after `fetch`" | Request and response types must be kept in sync by hand, or generated (OpenAPI) |
| tRPC | Types shared end to end without code generation | Ties every client to TypeScript and the backend code. Hides HTTP, which is something to learn |
| GraphQL | Clients ask for exactly the data they need | Much extra complexity for two clients |

### 5. Data access and migrations

**Why:** week 3 adds PostgreSQL, week 5 needs a schema, a migration and a query. This choice decides how close you stay to SQL.

| Option | Good | Costs |
| --- | --- | --- |
| Plain SQL (`pg` or `postgres.js`) plus a migration tool | Learn SQL properly, no magic | Result types written by hand, more boilerplate |
| Query builder (Kysely) | Type-safe, and it still reads like SQL | Database types must be kept in sync or generated |
| ORM: Prisma | Schema file, generated client and migrations in one, very popular | Its own schema language. Hides the SQL |
| ORM: Drizzle | Schema in TypeScript, close to SQL, light | Younger, the API still changes |

### 6. How times are stored

**Why:** all times are [local time at the hub](../domain/business-rules.md#booking-and-allocation-deadlines). Rental periods and deadlines must stay correct, also when summer time starts or ends.

| Option | Good | Costs |
| --- | --- | --- |
| `timestamptz` (a moment in UTC), plus the hub's time zone on the hub, for example `Europe/Amsterdam` | Every moment is unambiguous. Summer time is handled | Converting to hub time for display and for rules such as "12:00, two days before" |
| `timestamp` without time zone, in hub time | Simple: what you see is what is stored | Ambiguous in the hour when the clocks change |
| Date and time as separate columns | Matches how people think: "Saturday, 14:00" | Overlaps and durations become harder to calculate |

### Can wait until week 4

These matter once code is scaffolded. List them now, decide them in week 4.

| Decision | Why | Options |
| --- | --- | --- |
| Test framework | Week 5 and 6 need tests | Vitest, Jest, `node:test` |
| Lint and format | Consistent code from the first file | ESLint with Prettier, Biome |
| Where shared types live | Depends on decisions 1 and 4 | A shared package in the monorepo, or types generated from an API schema |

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
