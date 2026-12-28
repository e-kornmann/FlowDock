import type { AppType } from '@flowdock/backend';
import { hc } from 'hono/client';

export const api = hc<AppType>('/api');
