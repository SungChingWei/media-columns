import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://sungchingwei.github.io',
  base: '/media-columns',
  integrations: [sitemap()],
});
