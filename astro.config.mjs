import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://knowones.com',
  // GitHub Pages runs Jekyll, which drops folders starting with "_" (Astro's default is "_astro").
  build: { assets: 'assets' }
});
