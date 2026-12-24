// jeziki strani na enem mestu
// nov jezik: dodaj ga sem, dopiši prevode v profil.js in besedila.js, naredi pages/xx/index.astro in ga vpiši v astro.config.mjs

export const jezikiStrani = /** @type {const} */ ([
  { lang: 'sl', url: '/', kratica: 'SL', ime: 'Slovenščina', zastava: '/flags/si.svg', locale: 'sl_SI' },
  { lang: 'en', url: '/en/', kratica: 'EN', ime: 'English', zastava: '/flags/en.svg', locale: 'en_US' },
  { lang: 'hr', url: '/hr/', kratica: 'HR', ime: 'Hrvatski', zastava: '/flags/hr.svg', locale: 'hr_HR' },
]);
