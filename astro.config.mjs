// @ts-check
import { defineConfig } from 'astro/config';

// TODO: Domena po nakupi!
export default defineConfig({
  site: 'https://www.example.com',
  build: {
    // css v ločenih datotekah zaradi varnosti (CSP)
    inlineStylesheets: 'never',
    format: 'directory',
  },
  vite: {
    build: { assetsInlineLimit: 0 },
  },
  compressHTML: true,
  // jeziki, slovenščina na / angleščina na /en/ hrvaščina na /hr/
  i18n: {
    defaultLocale: 'sl',
    locales: ['sl', 'en', 'hr'],
    routing: { prefixDefaultLocale: false },
  },
});
