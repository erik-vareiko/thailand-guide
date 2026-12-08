import { defineConfig } from 'vite';

export default defineConfig({
  // GitHub Pages serves the site from /<repo>/ (set by the deploy workflow).
  base: process.env.BASE_PATH ?? '/',
  // MapLibre (~1 MB) plus ~350 places of text: one cacheable file (~450 kB gzip), so the default warning is noise.
  build: { chunkSizeWarningLimit: 2000 },
});
