# Learning Journal


> 2026-07-28


## Learned

### Architecture Decision Records (ADR)

Learned why important technical and domain decisions should be documented using ADRs.

Created ADRs for:

- Project vision and goals.
- Choosing PostgreSQL over MongoDB.
- Separating Hubs and Rental Locations.
- Choosing React + Vite for the internal application.
- Separating frontend and backend services.
- Reserving Products instead of Physical Assets.

Learned that ADRs are not documentation of code, 
but documentation of important decisions and the reasoning behind them.

---

### Architecture Documentation

Learned the difference between:

- Architecture overview
- Architecture principles
- Architecture decisions
- Domain documentation

Created documentation structure


---

### Domain Modelling

Learned that modelling the business domain should happen before implementation.

Important distinctions:

- Product ≠ Asset
- Hub ≠ Rental Location
- Incident ≠ Transaction

A customer reserves a product, while FlowDock operationally assigns physical assets.

---

### Architecture Diagrams

Learned how diagrams help communicate system architecture.

Created Mermaid diagrams for:

- High-level architecture
- Domain overview
- Reservation flow
- Domain layers
- Deployment overview
- Request flow

Learned that diagrams should explain the system, not replace architectural decisions.

---

### Frontend Architecture

Refined the decision around React and Next.js.

Learned that different applications can have different requirements:

- Internal operations platform → React + Vite
- Future customer reservation platform → Next.js

The choice should be based on the problem, not because one technology is more popular.

---

## Decisions Made

- FlowDock will be treated as a professional software project simulation.
- Architecture decisions will be documented using ADRs.
- Domain concepts will be defined before implementation.
- The system will start simple and avoid premature complexity.

---
---


> 2026-08-02


## Learned

### Incidents and transactions are different things

An incident is something that happens operationally, a transaction is money. A late return is an incident, and the late fee is a transaction. Keeping them apart means the operational story and the financial story can each be told on their own. Recorded in [ADR-007](../architecture/architecture-decisions/ADR-007-incident-and-transaction-separation.md).

---

### Reservation lines

A reservation is not one product: it is a list of reservation lines, each with one product and a quantity. That turned out to be the place where most rules live, because rules differ per product.

---

### Participant Assignment and Allocation

Learned that a reservation line needs two separate connections:

- To the people using it (participant assignment), because age rules apply per product, not per reservation. Recorded in [ADR-008](../architecture/architecture-decisions/ADR-008-participant-assignment.md).
- To the physical equipment (allocation), because the customer reserves a product and operations picks the asset later. Refined in [ADR-006](../architecture/architecture-decisions/ADR-006-reserve-products-not-assets.md).

The customer decides the first at booking time, operations decides the second later. Same shape, different owner and different moment.

---

### Writing down what we deliberately don't model

A cancellation is not an incident: an incident happens during an active rental, a cancellation prevents the rental from happening. Asset transport and consumable stock are deliberately not modelled yet.

Learned that writing down a deliberate simplification is as important as writing down a concept. Otherwise it looks like an oversight.

---

### Reviewing the docs as a whole

Added an architecture review command that checks the domain docs, ADRs and diagrams against each other. Fixing terminology across the docs showed how quickly the same concept gets different names in different files.


---

## Decisions Made

- Incidents and transactions are separate concepts.
- A reservation consists of reservation lines.
- Participants are assigned to reservation lines at booking time. Assets are allocated to reservation lines by operations later.
- A cancellation reason is recorded on the reservation, not as an incident.
- Asset transport and consumable stock are deliberately not modelled yet.

---
---


> 2026-11-09


## Learned

### One home for every fact

Found the same information in several places: the architecture principles were listed in three files, and the learning goals in two. Copies drift apart over time, and then nobody knows which one is true.

Learned to give every kind of information exactly one home and to link to it everywhere else. The ownership table lives in `.claude/rules/documentation.md`, so Claude enforces it too.

Also learned not to hard-code lists that grow. The architecture review command said "ADR-001 through ADR-007" and silently skipped ADR-008. Pointing at the folder instead avoids that.

---

### CLAUDE.md vs rules vs skills vs settings

Learned what each part of the Claude Code setup is for:

- **CLAUDE.md**: instructions Claude reads every session. Advisory: Claude follows it, but nothing forces it.
- **Rules** (`.claude/rules/`): also loaded automatically, and they can be path-scoped. The comments rule only loads when Claude works on code files, so it costs no context while there is no code.
- **Skills** (`.claude/skills/`): loaded on demand or invoked with `/name`. Good for repeatable workflows.
- **settings.json**: enforced by the harness, not by Claude's judgement. Used for denying access to secret files and turning off the AI co-author line.
- **Commands** (`.claude/commands/`): the older form of skills. Moved `architecture-review` to a skill.

The mental model: CLAUDE.md is advisory, settings are enforced, skills load on demand.

---

### Skills with a clear purpose

Created three skills, each with one job:

- `/architecture-review`: substance. Are the domain docs, ADRs and diagrams consistent, and are we ready for the next phase?
- `/update-docs`: hygiene. Duplicates, broken links, stale references. Changes where things are written, never what was decided.
- `/new-adr`: interviews me about a decision first, then drafts the ADR as Proposed. The decision stays mine.

Learned that splitting review into "substance" and "hygiene" keeps each skill focused.

Third-party skills follow the same ground rule as technologies: only add one when it solves a problem FlowDock has now. Generic skills belong at user level, not in the repo, and a third-party skill should be read before installing it, because it is a set of instructions Claude will follow.

---

### Secrets

Learned that denying `Read` in `settings.json` only blocks Claude's file tools, not the shell or scripts. That's why there is also a rule that covers everything else.

The contract for secret files is a committed `.env.example` with placeholder values. `.env`, `*.local` and `.claude/settings.local.json` are git-ignored.

---

### Goals and roadmap

Learned that goals should not live in README or CLAUDE.md: they change every week. They live in the [roadmap](roadmap.md), and README and CLAUDE.md link to it.

Also learned not to write down undecided choices as if they were facts. An early stack sketch named Prisma, but data access is still an open decision for the Foundation phase.


---

## Decisions Made

- Every fact has one home. Other documents link to it.
- Generic third-party skills are installed at user level, only when needed.
- Claude is not listed as a co-author.

---
---


> 2026-11-10


## Learned

### Examples make concepts click

Participant assignment and allocation only became really clear with one concrete reservation worked out in a table: who uses which product, and which asset goes to which line. That example also settled that one allocation means exactly one asset. Concrete examples now live in the [domain model](../domain/domain-model.md#participant-assignment).

---

### Rules with time in them

Added the first rules that depend on time: the booking cutoff, the allocation deadline and late reservations. Learned to write them with an example ("a rental on Saturday...") and to state which clock they use (local time at the rental location).

Capacity is checked the same way as age: per reservation line, by looking at the participants assigned to that line. 2 × Electric Catamaran needs exactly 4 people assigned to the catamaran line. Four people somewhere on the reservation is not enough, because some of them might be on a SUP.

---

### Parking is not building

Questions like shortage and spare equipment came up while modelling. Learned that parking a question with a clear trigger ("comes back when") does not conflict with "design for learning, not for millions of users". Parking costs nothing; building it now would.

---

### Open questions have one home

Open questions were kept both in this journal and in the roadmap. Now they only live in the [roadmap](roadmap.md#parked): the journal records what was learned and decided, the roadmap tracks what is still open.

Also found that ADR-002 said a reservation needs available assets, while ADR-006 says reservations are made for products. Accepted ADRs must never contradict each other or the business rules.

---

### Glossary for actors and rule terms

"Employee" and "operations" were both used for the same people. Picked operations. Rule terms such as booking cutoff and capacity now have a glossary entry that links to the rule, so the meaning lives in the glossary and the numbers live in the business rules.


---

## Decisions Made

- One allocation assigns exactly one asset.
- An Electric Catamaran takes exactly 2 participants.
- Booking and allocation deadlines are part of the business rules.
- A customer who joins the rental is also a participant.
- Each driver has a home hub. Each hub recruits its own drivers.
- Allocation properties are deferred until Phase 3.
- Open questions live in the roadmap, not in the journal.
- Accepted ADRs never contradict each other or the business rules.
- FlowDock starts with one hub and four rental locations.

---
---


> 2026-11-29


## Learned

### Monorepo tools stack on top of each other

pnpm workspaces install dependencies and link the apps and packages. Turborepo sits on top: it only decides when our own scripts run, and caches the result. Nx can do more, but its generators write the configuration for you, which hides how the tools underneath work.

---

### A hidden reason undermines an ADR

I want the stack to look good on my CV too. As a hidden rule, that would have made the ADRs give a different reason than the real one. It became a public tie-breaker instead: a technology must solve a problem FlowDock has first, and only among options that do, learning value and market demand decide.

---

### Classes or types plus functions

Classic DDD books model the domain with classes that guard their own rules. In TypeScript, plain types plus functions fit better: data goes to JSON and the database unchanged, and a type that only the checking function can produce does the guarding. A class with only static methods adds nothing a file doesn't already do.

---

### A generic package becomes a junk drawer

The only entry requirement for a `utils` package is "used in two places", so everything ends up there. Packages are named after what they hold, and created only when a second app needs them.

---

### Node runs TypeScript now

Since v24.12, Node strips types itself and runs a `.ts` file without a build step, as long as the code only uses erasable syntax. TypeScript 7 rewrote the compiler in Go, about ten times faster. How the backend runs TypeScript became its own Foundation decision.


---

## Decisions Made

- When several technologies solve the problem, learning value and market demand break the tie, openly.
- FlowDock is a monorepo with pnpm workspaces and Turborepo (ADR-010).
- Domain logic lives in the backend. It moves to a shared package only when a frontend needs the same rule.
- The domain is modelled with types and functions, without classes (ADR-011).
- No generic `utils` package.
- A headless CMS such as Sanity is parked until the customer app design shows which content needs editing.
- The six-week plan moved two weeks to match reality.

---
---


> 2026-11-30


## Learned

### tRPC hides HTTP

tRPC looked simpler, and in code it is. But it chooses the URLs and status codes, wraps every response in its own format and batches calls into one request. The Hono RPC client gives the same end-to-end types on top of normal REST routes, so designing the API and reading the Network tab stay part of the work.

---

### Booming is not the same as job adverts

Hono's npm downloads grew more than eightfold in a year, while Express, Fastify and NestJS each grew by about 40%. Job adverts follow existing codebases, so they lag behind adoption. Download counts also include CI pipelines and transitive installs, so year-on-year growth says more than the absolute numbers.

---

### Erasable syntax

Node strips types by replacing them with spaces, so only TypeScript that leaves valid, unchanged JavaScript behind can run: no enums, parameter properties, runtime namespaces or decorators. An `as const` array with a derived union type replaces an enum. Type-only imports need `import type`, because Node handles each file on its own and can't tell a type from a value. Because types become spaces of the same length, stack traces point to the right line without source maps.

---

### Conventions are not ADRs

How constants are written changes nothing in the system's structure, so it became a Claude rule for TypeScript files instead of an ADR. The domain constant is the source, and Zod schemas at the API edge are derived from it, so the domain doesn't depend on Zod.

---

### A release candidate is not a promise

Semver only promises compatibility from 1.0.0 onwards. Between release candidates anything may still change, so Drizzle's RC is pinned exactly and upgraded deliberately. Starting on the RC means possible small breaks now, instead of a certain migration away from the 0.x API later.

---

### `timestamptz` doesn't store a time zone

Despite its name, `timestamptz` stores an exact moment in UTC. "Saturday 14:00 in Amsterdam" and "Saturday 13:00 UTC" are the same value. The time zone belongs on the hub, and rules like "12:00, two days before" are calculated in it with `Temporal`, which handles summer time by design.

---

### Windows searches the system PATH first

mise was installed but unused: its shims weren't on the PATH, and a system-wide Node in Program Files would have won anyway, because Windows searches the system PATH before the user PATH.


---

## Decisions Made

- The backend uses Hono on Node (ADR-012).
- The backend offers a REST API with JSON, and TypeScript apps call it through the Hono RPC client (ADR-013).
- The backend runs its TypeScript with Node type stripping, with no build step (ADR-014).
- Constants are `as const` arrays with a derived type. Zod schemas are derived from them at the API edge.
- An independent API contract and n8n workflow automation are parked until their triggers happen.
- Data access uses Drizzle, with migrations as SQL files in git (ADR-015).
- Moments are stored in UTC and calculated in hub time with `Temporal`, so the backend needs Node 26 (ADR-016).
- mise pins the Node and pnpm versions (ADR-017).
- Pre-releases are pinned exactly. Major upgrades are proposed first, minor and patch updates are batched, and security fixes are reported straight away.
- All Foundation decisions are made.

---
---


> 2026-12-06


## Learned

### A darker brand colour can fix a contrast problem

Aperol orange is too light for small text on white (3.3:1). The first dark green only reached 4.1:1 as text on an Aperol button. Moving the dark green toward a bluer grachtengroen lifted it to 4.5:1, so the button passes AA without changing the orange.


---

## Decisions Made

- The brand palette is Plas: Gracht, Lake, Aperol and Mist ([brand.md](../design/brand.md)).
- The language of the customer app is parked. The slogan follows from it.

---
---


> 2026-12-28


## Learned

### A brighter blue can be a worse web colour

`#6666FF` looks livelier than `#455CC7`, but white text on it reaches only 4.3:1, just under the 4.5:1 that AA asks for. `#455CC7` reaches 5.8:1, so it works for links and button labels.


---

## Decisions Made

- The logo is done, and the palette now follows it: Navy and Cobalt replace Gracht and Lake ([brand.md](../design/brand.md)).
- Cobalt is `#455CC7` on the web, not `#6666FF`. Vehicle wraps do sit close to `#6666FF`, and print uses Pantone 2726 C.
- This drops the earlier idea of standing out by avoiding blue.
- Aperol stays, only for the main action in the apps.
- The apps use Chakra Petch.

---
---


> 2026-12-28 (later)


## Learned

### Harmony comes from a shared hue

The colours clashed because their undertones differed: `#455CC7` was bluer than the navy, and Mist still had the green tint of Plas. Comparing hues in OKLCH, a colour space built around how people see colour, made that visible.

### Contrast that passes can still look harsh

Navy text on Aperol passed AA, but it was unpleasant to look at. The contrast ratio measures lightness only, not how two strong colours work together. It is a minimum, not proof that a combination looks good.


---

## Decisions Made

- Aperol is no longer a brand colour. The main action is a filled Cobalt button.
- The apps are light mode only, with Mist dominant, Navy second and Cobalt for actions.
- Navy is now `#211F4D`, Cobalt `#5C5CF5` and Mist `#F7F7FD`, a light look inspired by [Fontsource](https://fontsource.org/) ([brand.md](../design/brand.md)). This replaces the values from earlier today.
- Screen colours don't have to match the Pantone swatch exactly.
- The name is always written flowdock™, in lowercase.
- Headings use Chakra Petch, 400 when large and 500 when smaller. All other text uses Onest 400 and 500. Heavier text looked too loud. SFT Sushka and Factor A were tried, but they need a paid license for a public repository or website.

---
---


> 2026-12-28 (Docker)


## Learned

### The four basics of Docker

- **Image:** a recipe to build containers.
- **Container:** a running copy made from the image. It runs the program, but my data isn't in it.
- **Volume:** data that is stored next to my container. If the container gets deleted or I restart my computer, the volume stays.
- **Network:** lets containers find each other by name. My Mac isn't on it, so it uses `localhost:5432`.

### Docker as making soup

| Docker | Soup |
| --- | --- |
| Image | the recipe |
| Container | the pan on the stove, cooking from that recipe |
| Volume | the fridge next to it, where the ingredients (my tables) are kept |
| Network | the kitchen door, which decides who can come in and ask for something |
| `compose.yaml` | the note that says which recipe, which fridge and which door to use |
| The computer Docker runs on | the stove: my Mac now, a rented server (for example at AWS) later |

`docker compose down` throws away the pan, and the fridge stays full. `docker compose down -v` throws away the fridge too.

### mise and containers solve different problems

mise gives my Mac the right version of Node. A container packs up the finished app with everything it needs, so it runs the same way on a server. While I build, the backend runs on my Mac and only PostgreSQL runs in Docker.


---

## Decisions Made

- Docker runs on my Mac through Docker Desktop. It is the standard setup and shows containers and volumes in a window. The current OrbStack needs a newer macOS than mine.
- Local development uses PostgreSQL 19, the newest stable version. There is no existing data to migrate, so there is no reason to start on an older one.
