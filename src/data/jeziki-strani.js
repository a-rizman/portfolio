// jeziki strani na enem mestu
// nov jezik: dodaj ga sem, naredi profil.xx.js, besedila v besedila.js, pages/xx/index.astro in ga vpiši v astro.config.mjs

import * as sl from './profil.js';
import * as en from './profil.en.js';
import * as hr from './profil.hr.js';

export const jezikiStrani = [
  { lang: 'sl', url: '/', kratica: 'SL', ime: 'Slovenščina', zastava: '/flags/si.svg', locale: 'sl_SI', vsebina: sl },
  { lang: 'en', url: '/en/', kratica: 'EN', ime: 'English', zastava: '/flags/en.svg', locale: 'en_US', vsebina: en },
  { lang: 'hr', url: '/hr/', kratica: 'HR', ime: 'Hrvatski', zastava: '/flags/hr.svg', locale: 'hr_HR', vsebina: hr },
];

// vsebina iz profil datoteke za izbran jezik
export const vsebina = (lang) => jezikiStrani.find((j) => j.lang === lang).vsebina;
