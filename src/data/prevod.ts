// prevodi: vsako besedilo { sl, en, hr } se zamenja z besedilom v izbranem jeziku
// tako so vsi jeziki zapisani skupaj, stran pa dobi navadno besedilo
import { jezikiStrani } from './jeziki-strani.js';
import * as profil from './profil.js';
import { besedila } from './besedila.js';

// 'sl', 'en' ali 'hr'
export type Jezik = (typeof jezikiStrani)[number]['lang'];

type Prevod<T> = Record<Jezik, T>;

// kakšna je vrednost ko so prevodi zamenjani z enim jezikom
export type Prevedeno<T> =
  T extends Prevod<infer U> ? Prevedeno<U>
  : T extends readonly (infer E)[] ? Prevedeno<E>[]
  : T extends object ? { [K in keyof T]: Prevedeno<T[K]> }
  : T;

const kode: readonly string[] = jezikiStrani.map((j) => j.lang);

// objekt je prevod če so vsi njegovi ključi jeziki
const jePrevod = (v: object): v is Prevod<unknown> => {
  const kljuci = Object.keys(v);
  return kljuci.length > 0 && kljuci.every((k) => kode.includes(k));
};

// gre skozi vse podatke in pri vsakem prevodu vzame izbran jezik
// če kakšen prevod manjka se build ustavi in pove kje
export function prevedi<T>(v: T, lang: Jezik, mesto = ''): Prevedeno<T> {
  if (Array.isArray(v)) return v.map((x, i) => prevedi(x, lang, `${mesto}[${i}]`)) as Prevedeno<T>;
  if (v && typeof v === 'object') {
    if (jePrevod(v)) {
      const manjka = kode.filter((k) => !(k in v));
      if (manjka.length) throw new Error(`Manjka prevod (${manjka.join(', ')}) pri ${mesto}`);
      return prevedi(v[lang], lang, mesto) as Prevedeno<T>;
    }
    return Object.fromEntries(
      Object.entries(v).map(([k, x]) => [k, prevedi(x, lang, mesto ? `${mesto}.${k}` : k)]),
    ) as Prevedeno<T>;
  }
  return v as Prevedeno<T>;
}

// vsebina iz profil.js in besedila iz besedila.js za izbran jezik
export const vsebina = (lang: Jezik) => prevedi({ ...profil }, lang);
export const besedilaZa = (lang: Jezik) => prevedi(besedila, lang);
