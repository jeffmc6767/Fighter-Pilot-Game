import { defineConfig } from 'vite';

export default defineConfig({
  // Use a relative base so the built site works on GitHub Pages project sites
  // (https://<user>.github.io/<repo>/) without needing the repo name hardcoded.
  base: './',
});
