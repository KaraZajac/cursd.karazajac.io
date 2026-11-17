// @ts-check
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

// Static dashboard over the committed data in ./data. The server rebuilds it whenever
// main moves (cursd-sync), and the daily collector commits new status-page data.
export default defineConfig({
  site: process.env.PAGES_SITE || 'https://cursd.karazajac.io',
  trailingSlash: 'ignore',
  integrations: [sitemap({ filter: (page) => !page.endsWith('/404/') })],
  build: { format: 'directory' },
  scopedStyleStrategy: 'class',
});
