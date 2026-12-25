import { defineConfig } from 'vite';

// The app loads from file:// inside Electron, so every path must be relative.
export default defineConfig({
  base: './',
  build: { outDir: 'dist', emptyOutDir: true, target: 'es2022' },
  worker: { format: 'es' },
  server: { fs: { allow: ['..'] } },
  test: { globals: true, environment: 'happy-dom' },
});
