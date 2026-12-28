# ADR-017 — Pin tool versions with mise

**Date:** 2026-11-30  
**Status:** Accepted

---

## Context

flowdock™ needs specific tool versions: Node 26 for Temporal ([ADR-016](ADR-016-store-moments-in-utc-calculate-in-hub-time.md)) and pnpm for the workspaces ([ADR-010](ADR-010-monorepo-with-pnpm-and-turborepo.md)).

Other projects on the same machine may need other Node versions. Since Node 25, Node no longer ships Corepack, the tool that used to provide pnpm. So pnpm has to come from somewhere else.

Without a pinned version, "works on my machine" depends on whatever happens to be installed.

---

## Decision

A `mise.toml` at the repository root pins the major versions of Node and pnpm. In the project folder, mise makes exactly those versions active.

- mise is used only for tool versions.
- Tasks are run by Turborepo (ADR-010), not by mise.
- mise doesn't load environment variables or `.env` files. Secrets stay where `.claude/rules/secrets.md` keeps them.
- Docker images pin Node through their base image. CI in Phase 4 reads the same `mise.toml`.

---

## Rationale

- One file pins both Node and pnpm, and it is versioned with the code.
- Switching between flowdock™ and other projects needs no manual steps.
- It replaces Corepack for installing pnpm.
- mise is already installed on the development machine.
- With the tie-breaker from the [ground rules](../../about/flowdock.md#ground-rules): mise is the rising successor to nvm and asdf, and a common tool in platform engineering. It also manages other languages, should flowdock™ need one later.

---

## Consequences

### Positive

- The same Node and pnpm versions everywhere the repository is used.
- No conflict with Node versions other projects need.
- CI can use the same file.

### Negative

- One more tool, with its own setup.
- On Windows, mise works through shims on the PATH. A Node installed system-wide comes earlier on the PATH and wins unless it is removed or moved.
- mise's Windows support is less mature than on macOS and Linux.
- The Node version is also stated in the Dockerfiles' base image, so a Node upgrade touches both.

---

## Alternatives Considered

### nvm-windows or fnm with a `.node-version` file

Advantages:

- Simple, single-purpose tools.

Reason not chosen:

They manage only Node. pnpm would still need another way to install, now that Node no longer ships Corepack.

### pnpm managing the Node version

Advantages:

- No extra tool. pnpm can download the Node version a project declares.

Reason not chosen:

It only applies inside pnpm scripts. Running `node` directly still uses the system version, and pnpm itself still needs installing.

### Volta

Advantages:

- Pins Node and the package manager per project.

Reason not chosen:

It is no longer maintained.

### No version manager

Advantages:

- Nothing to set up.

Reason not chosen:

Installing Node 26 system-wide would affect every other project on the machine.
