# ADR-016 — Store moments in UTC, calculate in hub time

**Date:** 2026-11-30  
**Status:** Accepted

---

## Context

All times in flowdock™ are local time at the hub ([business-rules.md](../../domain/business-rules.md#booking-and-allocation-deadlines)). Rules such as the booking cutoff ("12:00, two days before the rental date") and the allocation deadline are defined in that local time. They must stay correct when summer time starts or ends.

The availability check compares rental periods that may overlap, so durations and overlaps must be easy to calculate.

Three places need an answer:

- How the database stores a moment.
- What a moment looks like in TypeScript, inside the domain types of [ADR-011](ADR-011-model-the-domain-with-types-and-functions.md).
- How a moment travels through the API of [ADR-013](ADR-013-rest-api-with-hono-rpc-client.md).

JavaScript's `Date` is mutable, knows only the computer's own time zone, and has no way to express a calendar date without a time. `Temporal`, its replacement in the language, is enabled by default since Node 26.

---

## Decision

**In the database**

- Every moment, such as the start and end of a rental or when a reservation was made, is a `timestamptz` column. PostgreSQL stores it as an exact moment in UTC.
- A hub stores its time zone as an IANA name, for example `Europe/Amsterdam`.

**In code**

- Moments are `Temporal.Instant`.
- Calendar dates, such as the rental date, are `Temporal.PlainDate`.
- Calculations in hub time, such as a deadline at 12:00, use `Temporal.ZonedDateTime` with the hub's time zone.
- The domain doesn't use `Date`. Where a library hands over a `Date` or a string, the data-access layer or the API edge converts it.

Temporal values are immutable values from the language itself. ADR-011 allows library classes, so they may appear in domain types.

**In the API**

- Moments travel as ISO 8601 strings in UTC, such as `"2026-12-05T13:00:00Z"`. Calendar dates travel as `"2026-12-05"`.
- Zod validates these strings at the API edge and converts them to Temporal values.

**Runtime**

- The backend needs Node 26 LTS or newer. That is within ADR-014's "Node 24 LTS or newer", and narrows it.
- Frontends use a Temporal polyfill for as long as a supported browser lacks Temporal. Safari doesn't support it yet.

---

## Rationale

- An instant in UTC is unambiguous. There is no hour that occurs twice when the clocks go back.
- Durations and overlaps between rental periods become simple comparisons.
- Storing the time zone on the hub keeps "local time at the hub" a fact in the data, not an assumption in the code.
- Temporal calculates hub-time rules correctly across summer time by design. A deadline such as "12:00, two days before" can be written as one readable expression.
- With the tie-breaker from the [ground rules](../../about/flowdock.md#ground-rules): Temporal is new in the language and most developers haven't used it yet.

---

## Consequences

### Positive

- Every stored moment is unambiguous.
- Hub-time rules are correct in summer and winter time without special cases.
- Availability checks compare instants, with no time zone logic.
- A second hub in another time zone needs only its own time zone value.

### Negative

- Every boundary converts: database to Temporal, API string to Temporal, and back.
- The backend's minimum becomes Node 26.
- Frontends need a polyfill until every supported browser ships Temporal.
- If a government changes its time zone rules after a reservation was made, a stored future moment keeps its UTC value and moves on the local clock. For example, this could happen if the EU stops changing the clocks. Reservations are made at most months ahead, and rule changes are announced long before, so the risk is accepted.

---

## Alternatives Considered

### `timestamp` without time zone, in hub time

Advantages:

- What is stored is what people see.

Reason not chosen:

The hour when the clocks go back occurs twice, so some stored times are ambiguous. Every comparison silently assumes all data is in one time zone.

### Separate date and time columns

Advantages:

- Matches how people think: "Saturday, 14:00".

Reason not chosen:

Durations, overlaps and periods that cross midnight become hard to calculate, and the availability check depends on exactly those.

### `Date` in code

Advantages:

- Built in everywhere, including Safari, with no polyfill.

Reason not chosen:

It is mutable, knows no time zone but the computer's own, and has no plain date type. Hub-time rules would need a date library on top.

---

## Related Concepts

- Hub
- Rental Location
- Reservation
- Reservation Line
- Booking Cutoff
- Allocation Deadline
