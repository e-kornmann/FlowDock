# Dependencies

Pin a pre-release version exactly, without `^` or `~`: `"drizzle-orm": "1.0.0-rc.6"`. A range lets pnpm move to a later pre-release by itself, and pre-releases can break between versions.

## Check for stable releases

Before starting work that touches the code (a scaffold, a feature, or a change to a `package.json`), check whether a pinned pre-release now has a stable release, with `pnpm outdated` or `pnpm view <package> dist-tags`. Do the same for new major versions of the other dependencies.

When one exists, tell Elton before starting the planned work:

- what the new version is,
- what its changelog lists as breaking changes,
- what in flowdock™ would have to change.

Upgrade only after Elton agrees, as a commit of its own (`build(deps): upgrade drizzle-orm to 1.0.0`), with the type check and the tests passing. If an upgrade conflicts with an accepted ADR, propose a new ADR instead.

## Minor and patch versions

Semver promises that minor and patch versions of stable releases don't break anything, so they need no question per package. At the start of a new week, suggest updating them. When Elton agrees, update them together with `pnpm update`. The type check and the tests must pass, and the result is one commit: `build(deps): update dependencies`.

## Security

When `pnpm audit` reports a vulnerability, tell Elton straight away, whatever kind of version the fix is.
