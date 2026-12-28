import { serve } from '@hono/node-server';
import { app } from './app.ts';

serve({ fetch: app.fetch, hostname: '127.0.0.1', port: 3000 }, ({ address, port }) => {
  console.log(`Backend listening on http://${address}:${port}`);
});
