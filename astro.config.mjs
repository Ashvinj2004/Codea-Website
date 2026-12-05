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
  // Build CSS for Safari 16+, Firefox 115+ and Chrome/Edge 110+, so needed prefixes (e.g. -webkit-backdrop-filter
  // for Safari 16/17) are added automatically. The site was checked against these versions (see TESTING.md).
  vite: { build: { cssTarget: ['safari16', 'ios16', 'firefox115', 'chrome110', 'edge110'] } },
  devToolbar: { enabled: false },
});
