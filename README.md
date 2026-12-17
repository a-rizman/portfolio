# Moj portfolio

Moja osebna CV in portfolio stran. Na njej je nekaj o meni, moja izobrazba, izkušnje, veščine, projekti in kontakt.

Stran sem naredil z [Astro](https://astro.build). Je statična, kar pomeni da je hitra, nima baze ali prijave in jo lahko postavim na kateri koli strežnik. Pisave in ikone so vgrajene, tako da stran ne kliče nobenih zunanjih storitev.

Z gumbom **Prenesi CV** se stran natisne kot A4 življenjepis (shrani kot PDF).

## Zagon

```bash
npm install
npm run dev       # razvoj na http://localhost:4321
npm run build     # zgradi stran v dist/
npm run preview   # predogled zgrajene strani
```

Rabi Node.js 22 ali novejši.

## Struktura

- `src/data/profil.js` vsa vsebina strani
- `src/pages/index.astro` postavitev strani
- `src/styles/global.css` izgled, barve so na vrhu
- `src/scripts/main.js` meni, filtri projektov, obrazec
- `public/` slike, logotipi, zastave
- `deploy/` nastavitve za nginx

## Kontaktni obrazec

Zaenkrat obrazec odpre program za e-pošto z že izpolnjenim sporočilom. Ko postavim svoj strežnik, bom dodal pravo pošiljanje.

## Objava

Stran bom gostil na svojem strežniku z nginx. Nastavitve z varnostnimi glavami so v `deploy/`, HTTPS pa dobim brezplačno s Certbot (Let's Encrypt).
