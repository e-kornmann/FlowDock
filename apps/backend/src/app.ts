import { Hono } from 'hono';

export const app = new Hono().get('/health', c => c.json({ status: 'ok' }, 200));

/** The routes as a type, for the typed client in the frontends. See ADR-013. */
export type AppType = typeof app;
