import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      // /api/health in the browser becomes /health on the backend.
      '/api': { target: 'http://127.0.0.1:3000', rewrite: path => path.replace(/^\/api/, '') },
    },
  },
});
