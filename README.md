# Moj portfolio

Moja osebna CV in portfolio stran. Na njej je nekaj o meni, moja izobrazba, izkušnje, veščine, projekti in kontakt. Stran je v treh jezikih: slovensko, angleško in hrvaško.

Stran sem naredil z [Astro](https://astro.build). Je statična, kar pomeni da je hitra, nima baze ali prijave in jo lahko postavim na kateri koli strežnik. Pisave in ikone so vgrajene, tako da stran ne kliče nobenih zunanjih storitev.

## Zagon

```bash
npm install
npm run dev       # razvoj na http://localhost:4321
npm run build     # zgradi stran v dist/
npm run preview   # predogled zgrajene strani
```

Rabi Node.js 22 ali novejši.

## Struktura

- `src/data/profil.js` vsa vsebina strani v vseh treh jezikih
- `src/data/besedila.js` gumbi, naslovi in sporočila v vseh treh jezikih
- `src/data/prevod.ts` iz vsebine vzame izbran jezik
- `src/data/jeziki-strani.js` seznam jezikov strani in zastavic
- `src/data/pot.js` doda `/portfolio` pred poti do slik in strani
- `src/components/Stran.astro` cela stran
- `src/components/Casovnica.astro` časovnica za izobrazbo in izkušnje
- `src/components/Zastavice.astro` preklop jezika
- `src/components/Icon.astro` ikone
- `src/layouts/Base.astro` glava strani (naslov, opis, jeziki za iskalnike)
- `src/pages/` strani `/`, `/en/` in `/hr/`
- `src/styles/global.css` izgled, barve so na vrhu
- `src/scripts/main.js` meni, filtri projektov, obrazec
- `public/` slike, logotipi, zastave, CV
- `.github/workflows/deploy.yml` objava na GitHub Pages

## Jeziki

Slovenska stran je na `/`, angleška na `/en/` in hrvaška na `/hr/`.

Vsi prevodi so skupaj pri vsakem besedilu, tako da vse spremenim na enem mestu:

```js
opomba: {
  sl: 'Predvidena diploma 2027',
  en: 'Expected graduation 2027',
  hr: 'Očekivana diploma 2027.',
},
```

Kar je v vseh jezikih enako (mail, povezave, slike, ikone, ravni veščin), je zapisano samo enkrat. Če kakšen prevod manjka, se build ustavi in izpiše kje.

Nov jezik dodam v `jeziki-strani.js`, dopišem prevode v `profil.js` in `besedila.js`, naredim stran `src/pages/xx/index.astro` in jezik vpišem v `astro.config.mjs`.

## CV, logotipi in slike

- CV v PDF dam v `public/cv/` in pot vpišem v `profil.cv`. Če je prazno, gumba Prenesi CV ni.
- Logotipe podjetij in šol dam v `public/logos/` in pot vpišem pri `logo`. Če logota ni, se pokaže ikona.
- Slike projektov dam v `public/projects/`.

## Meni na telefonu

Na telefonu je pod glavo vrstica z zastavicami in gumbom ☰, ki odpre seznam razdelkov. Na računalniku je meni v stranski vrstici.

## Kontaktni obrazec

Stran nima strežnika, zato obrazec odpre program za e-pošto z že izpolnjenim sporočilom.

## Objava

Stran je na GitHub Pages: https://a-rizman.github.io/portfolio/

Ob vsakem pushu na `main` jo GitHub Actions sam zgradi in objavi. V nastavitvah repozitorija je pod **Settings → Pages → Source** izbrano **GitHub Actions**.

Ker je stran pod `/portfolio/`, je v `astro.config.mjs` nastavljen `base`. Ko kupim domeno, v `site` vpišem domeno, zbrišem `base`, dodam domeno pod **Settings → Pages → Custom domain** in pri ponudniku domene nastavim DNS.
