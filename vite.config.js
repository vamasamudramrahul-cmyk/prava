import { defineConfig } from 'vite';

// Hash routing (#/group/forms) means the site works on any static host
// without extra rewrite rules.
export default defineConfig({
  base: './',
  build: { chunkSizeWarningLimit: 1500 }
});
