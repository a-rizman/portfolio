# Portfolio

My personal CV and portfolio website. I'm a third-year student of Informatics and Communication Technologies at FERI, University of Maribor.

**Live site:** https://a-rizman.github.io/portfolio/

<p>
  <img src="docs/screenshot-desktop.png" alt="Portfolio on desktop" width="72%" />
  <img src="docs/screenshot-mobile.png" alt="Portfolio on mobile" width="22%" />
</p>

## About the project

The site shows my education, work experience, skills and projects on one page. It is available in Slovenian, English and Croatian. Projects can be filtered by category, and the contact form sends messages through [Web3Forms](https://web3forms.com), since the site has no backend of its own.

## Technologies

- [Astro](https://astro.build) builds a static site, so it doesn't need a server or a database
- HTML and CSS without a CSS framework
- a small amount of plain JavaScript for the mobile menu, project filters and the contact form
- TypeScript for checking the components
- [Lucide](https://lucide.dev) and [Simple Icons](https://simpleicons.org) for icons, IBM Plex fonts (all self-hosted)
- GitHub Actions and GitHub Pages for automatic deployment on every push to `main`

## Translations

All three languages are written next to each other in `src/data/profil.js` and `src/data/besedila.js`, so I only have to change things in one place:

```js
opomba: {
  sl: 'Predvidena diploma 2027',
  en: 'Expected graduation 2027',
  hr: 'Očekivana diploma 2027.',
},
```

`src/data/prevod.ts` picks the right language for each page. If a translation is missing, the build stops and shows where.

## Running locally

You need Node.js 22 or newer.

```bash
npm install
npm run dev      # http://localhost:4321/portfolio/
npm run build    # builds the site into dist/
```

## Project structure

```
src/
  components/   page, timeline, language switch, icons
  data/         content and translations
  layouts/      page head and meta tags
  pages/        /, /en/ and /hr/
  scripts/      menu, filters and contact form
  styles/       global.css
public/         images, logos, flags and CV
```

## Contact

You can reach me through the [contact form](https://a-rizman.github.io/portfolio/en/#kontakt) on the site or on [GitHub](https://github.com/a-rizman).
