// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  site: 'https://www.codeatechnologies.com',
  // Clean folder URLs, matching Loudicon's sitemap: /solutions/logistics-erp/
  trailingSlash: 'always',
  build: { format: 'directory' },
  // Astro 7 defaults to JSX-style whitespace stripping, which can glue inline words together.
  // Keep the classic HTML-aware compression instead.
  compressHTML: true,
  integrations: [sitemap()],
  devToolbar: { enabled: false },
});
