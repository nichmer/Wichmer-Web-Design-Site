// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// Set `site` to the production domain once known (also set site.url in src/config/site.ts).
export default defineConfig({
  output: 'static',
  build: { inlineStylesheets: 'auto' },
  vite: { plugins: [tailwindcss()] },
});
