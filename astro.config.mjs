// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://nicolas-cros.fr',
  integrations: [sitemap()],
  redirects: {
    '/histoire': '/a-propos',
  },
  vite: {
    plugins: [tailwindcss()]
  }
});