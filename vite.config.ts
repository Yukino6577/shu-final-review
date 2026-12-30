import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    host: true,
    port: 5173,
    open: false,
    watch: {
      ignored: ['**/*.zip', '**/.cloudflare/**'],
    },
  },
  preview: {
    host: true,
    port: 4173,
  },
});
