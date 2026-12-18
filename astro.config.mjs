// @ts-check
import { defineConfig } from 'astro/config';

// stran je na github pages: https://a-rizman.github.io/portfolio/
// TODO: ko kupim domeno vpišem domeno v site in zbrišem base
export default defineConfig({
  site: 'https://a-rizman.github.io',
  base: '/portfolio',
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
