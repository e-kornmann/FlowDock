import { expect, test } from 'vitest';
import { app } from './app.ts';

test('GET /health answers that the backend is up', async () => {
  const response = await app.request('/health');

  expect(response.status).toBe(200);
  expect(await response.json()).toEqual({ status: 'ok' });
});

test('an unknown URL answers 404', async () => {
  const response = await app.request('/does-not-exist');

  expect(response.status).toBe(404);
});
