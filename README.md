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

- `src/data/profil.js` vsa vsebina strani v slovenščini
- `src/data/profil.en.js` in `profil.hr.js` ista vsebina v angleščini in hrvaščini
- `src/data/besedila.js` gumbi, naslovi in sporočila za vsak jezik
- `src/data/jeziki-strani.js` seznam jezikov strani in zastavic
- `src/components/Stran.astro` cela stran
- `src/components/Casovnica.astro` časovnica za izobrazbo in izkušnje
- `src/components/Zastavice.astro` preklop jezika
- `src/components/Icon.astro` ikone
- `src/layouts/Base.astro` glava strani (naslov, opis, jeziki za iskalnike)
- `src/pages/` strani `/`, `/en/` in `/hr/`
- `src/styles/global.css` izgled, barve so na vrhu
- `src/scripts/main.js` meni, filtri projektov, obrazec
- `public/` slike, logotipi, zastave, CV
- `deploy/` nastavitve za nginx

## Jeziki

Slovenska stran je na `/`, angleška na `/en/` in hrvaška na `/hr/`. Ko kaj spremenim v `profil.js`, moram to popraviti tudi v `profil.en.js` in `profil.hr.js`. Mail, slika, CV in povezave se vzamejo samo iz `profil.js`.

Nov jezik dodam v `jeziki-strani.js`, naredim `profil.xx.js`, dodam besedila v `besedila.js`, stran `src/pages/xx/index.astro` in jezik vpišem v `astro.config.mjs`.

## CV, logotipi in slike

- CV v PDF dam v `public/cv/` in pot vpišem v `profil.cv`. Če je prazno, gumba Prenesi CV ni.
- Logotipe podjetij in šol dam v `public/logos/` in pot vpišem pri `logo`. Če logota ni, se pokaže ikona.
- Slike projektov dam v `public/projects/`.

## Meni na telefonu

Na telefonu je pod glavo vrstica z zastavicami in gumbom ☰, ki odpre seznam razdelkov. Na računalniku je meni v stranski vrstici.

## Kontaktni obrazec

Zaenkrat obrazec odpre program za e-pošto z že izpolnjenim sporočilom. Ko postavim svoj strežnik, bom dodal pravo pošiljanje.

## Objava

Stran bom gostil na svojem strežniku z nginx. Nastavitve z varnostnimi glavami so v `deploy/`, HTTPS pa dobim brezplačno s Certbot (Let's Encrypt). Na strani ni nobenih inline stilov ali skript, zato deluje s strogim CSP.
