import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://erhanozturkdev.github.io',
  build: { format: 'file' }, // /concept-a is served from concept-a.html on GitHub Pages
  devToolbar: { enabled: false },
});
