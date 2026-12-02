import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';

// Demo app: mounts <HelpButton> for each ORDERA app. `npm run dev` / `npm run build`.
export default defineConfig({
  root: fileURLToPath(new URL('./demo', import.meta.url)),
  publicDir: fileURLToPath(new URL('./audio', import.meta.url)), // served at /help-audio/ via base below
  plugins: [react()],
  server: { port: 5199, fs: { allow: ['..'] } },
  build: {
    outDir: fileURLToPath(new URL('./dist', import.meta.url)),
    emptyOutDir: true,
    reportCompressedSize: true,
  },
});
