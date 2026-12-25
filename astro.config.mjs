// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://nicolas-cros.fr',
  integrations: [sitemap()],
  // Les anciennes pages renvoient vers la bonne partie de l'accueil.
  redirects: {
    '/projets': '/#projets',
    '/a-propos': '/',
    '/histoire': '/',
    '/contact': '/#contact',
  },
  vite: {
    plugins: [tailwindcss()]
  },
  // Les polices sont hébergées dans le site (src/assets/polices), avec leurs licences.
  // Les deux sont variables : un seul fichier couvre toutes les graisses.
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Gabarito',
      cssVariable: '--font-gabarito',
      fallbacks: ['system-ui', 'sans-serif'],
      options: {
        variants: [{ src: ['./src/assets/polices/gabarito.woff2'], weight: '400 900', style: 'normal' }],
      },
    },
    {
      provider: fontProviders.local(),
      name: 'Fraunces',
      cssVariable: '--font-fraunces',
      fallbacks: ['Georgia', 'serif'],
      options: {
        variants: [{ src: ['./src/assets/polices/fraunces.woff2'], weight: '100 900', style: 'normal' }],
      },
    },
  ],
});