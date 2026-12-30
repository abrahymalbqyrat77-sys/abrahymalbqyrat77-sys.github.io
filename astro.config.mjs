import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Change these two values (or set the environment variables) if the site moves.
// Repository called "<username>.github.io": BASE_PATH is "/".
// Any other repository, for example "portfolio": BASE_PATH is "/portfolio/".
const site = process.env.SITE_URL ?? 'https://abrahymalbqyrat77-sys.github.io';
const base = process.env.BASE_PATH ?? '/';

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'en', locales: { en: 'en', ar: 'ar' } },
    }),
  ],
  // Styles and scripts stay in files so the content security policy can forbid inline code.
  build: { inlineStylesheets: 'never' },
  vite: { build: { assetsInlineLimit: 0 } },
  devToolbar: { enabled: false },
});
