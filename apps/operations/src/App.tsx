import { parseResponse } from 'hono/client';
import { useEffect, useState } from 'react';
import { api } from './api.ts';

const BACKEND_LABELS = {
  checking: 'Checking the backend…',
  online: 'Backend is online',
  offline: 'Backend is offline',
} as const;

type BackendStatus = keyof typeof BACKEND_LABELS;

const checkBackend = async (): Promise<BackendStatus> => {
  try {
    await parseResponse(api.health.$get());
    return 'online';
  } catch {
    return 'offline';
  }
};

export const App = () => {
  const [backend, setBackend] = useState<BackendStatus>('checking');

  useEffect(() => {
    void checkBackend().then(setBackend);
  }, []);

  return (
    <main>
      <h1>flowdock™ operations</h1>
      <p>{BACKEND_LABELS[backend]}</p>
    </main>
  );
};
