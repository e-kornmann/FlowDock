import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './app.tsx';
import './main.css';

const root = document.getElementById('root');
if (!root) throw new Error('No element with id "root" found. Check index.html.');

createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
