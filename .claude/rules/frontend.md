---
paths:
  - "apps/operations/**"
  - "apps/customer/**"
---

# Frontend

## Talking to the backend

- Every request goes through the typed client in `src/api.ts`. No loose `fetch` calls and no hand-written response types.
- From `@flowdock/backend`, use only `import type`.
- Wrap a call in `parseResponse` from `hono/client`. The types only know the status codes a route declares, but a proxy or a crash can answer something else. `parseResponse` throws when that happens.
- Business rules live in the backend. A frontend may help the user, such as marking a required field, but the backend decides. Don't rebuild a business rule here.

## Components

- Function components only. One component per file, and the file has the same name as the component: `ReservationList.tsx`. Its test is `ReservationList.test.tsx`. Files without a component stay in kebab-case, such as `rental-dates.ts`.
- Every screen that loads data handles four states: loading, empty, error and filled. Say in the error what the user can do.
- Calculate a value while rendering when it follows from props or state. Don't copy it into state.
- Use an effect only to connect to something outside React, such as a request. Not to react to a click: do that in the event handler.
- No library for state, data fetching, routing, forms or components without asking Elton first.

## Design

Follow docs/design/brand.md for colours, fonts, buttons and the product name. Don't invent colours: use the CSS variables, and add a brand colour there when it is missing.

Ask when a screen needs something the brand doesn't cover, such as a colour for errors.

## Accessibility

- Use the element that fits: `button` for an action, `a` for a link, `label` for every field.
- Everything works with the keyboard, and the focus is always visible.
- Never show meaning with colour alone. Add text or an icon.

## Times

Times arrive as text in UTC. Show a rental in the time zone of its hub, not that of the browser. See docs/architecture/architecture-decisions/ADR-016-store-moments-in-utc-calculate-in-hub-time.md.
