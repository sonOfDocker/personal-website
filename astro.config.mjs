import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

const site = 'https://www.abrahamleal.com';

export default defineConfig({
  site,
  trailingSlash: 'always',
  i18n: { defaultLocale: 'en', locales: ['en', 'es'] },
  // The homepages are static files in public/, so list them for the sitemap.
  integrations: [sitemap({ customPages: [`${site}/`, `${site}/es/`] })],
});
