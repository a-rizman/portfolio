// hrvaška verzija, ista oblika kot profil.js samo prevedena besedila
// mail, slika, cv in povezave se vzamejo iz profil.js

import { profil as sl, povezave } from './profil.js';

export { povezave };

export const profil = {
  ...sl,
  vloga: 'Student informatike, FERI',
  lokacija: 'Maribor, Slovenija',
  povzetek: [
    'Ja sam Aleks, student 3. godine studija Informatike i komunikacijskih tehnologija na FERI-ju u Mariboru. Zanimaju me baze podataka, informacijski sustavi i telekomunikacije.',
    'Najradije se bavim praktičnim radom, od SQL i NoSQL baza (MySQL, PostgreSQL, MongoDB) do Linuxa, Dockera i programiranja u C#-u, Pythonu te web tehnologijama. Volim razumjeti kako sustavi rade zajedno i usput učim nove tehnologije.',
    'Kada ne programiram, bavim se 3D ispisom. Trenutno sam otvoren za studentski posao ili praksu u IT-u, gdje bih znanje primijenio u praksi i stekao što više iskustva.',
  ],
};

export const izobrazba = [
  {
    // Fakulteta
    naziv: 'Preddiplomski stručni studij Informatike i komunikacijskih tehnologija',
    ustanova: 'Fakultet elektrotehnike, računarstva i informatike, Sveučilište u Mariboru',
    kraj: 'Maribor',
    od: 'Lis 2024',
    do: 'Danas',
    opis: 'Stručni studij, trenutno 3. godina na smjeru Sistemska podrška informatici i komunikacijskim tehnologijama. Smjer obuhvaća operacijske sustave, poslužitelje, računalne mreže i baze podataka.',
    oznake: ['sistemska podrška', 'poslužitelji', 'mreže', 'baze podataka'],
    ikona: 'graduation-cap',
    logo: '',
  },
  {
    // Srednja šola
    naziv: 'Tehničar za računalstvo',
    ustanova: 'Elektrotehnička i računalna škola',
    kraj: 'Ptuj',
    od: 'Ruj 2020',
    do: 'Lip 2024',
    opis: 'Srednjoškolsko obrazovanje u području računalstva. Program je obuhvaćao operacijske sustave (Linux), baze podataka (MySQL), web tehnologije (HTML, CSS, JavaScript) i osnove programiranja u C++-u.',
    oznake: ['Linux', 'MySQL', 'web tehnologije', 'C++'],
    ikona: 'school',
    logo: '',
  },
];

export const izkusnje = [
  // Emitter Electronics
  {
    naziv: 'Asistent za sastavljanje i testiranje elektronike',
    podjetje: 'Emitter Electronics',
    kraj: 'Maribor',
    od: 'Srp 2024',
    do: 'Kol 2026',
    opis: 'Studentski posao (800+ sati) usmjeren na praktičnu elektroniku i testiranje. Pregledavao sam, sastavljao i testirao elektroničke module i upravljačke jedinice za vatrogasna i specijalna vozila te druge elektroničke upravljače i komponente.',
    oznake: ['elektronika', 'testiranje hardvera', 'kontrola kvalitete'],
    logo: '/logos/emitter.svg',
    ikona: 'briefcase-business',
  },
  // Trace IS
  {
    naziv: 'Praktikant u području IT-a',
    podjetje: 'Trace Solutions',
    kraj: 'Ormož',
    od: 'Svi 2023',
    do: 'Lip 2023',
    opis: 'Srednjoškolska praksa usmjerena na praktični IT rad. Sastavljao sam računalni hardver i poslužitelj, instalirao i konfigurirao Windows i Windows Server te uređivao web stranicu.',
    oznake: ['računalni hardver', 'Windows', 'Windows Server', 'uređivanje web stranica', 'WordPress'],
    logo: '/logos/traceis.svg',
    ikona: 'briefcase-business',
  },
];

// Področja pod veščinami
export const podrocja = [
  { naziv: 'Baze podataka', opis: 'Rad s relacijskim i NoSQL bazama (MySQL, PostgreSQL, MongoDB), od dizajna sheme do upita.', ikona: 'database' },
  { naziv: 'Linux i poslužitelji', opis: 'Postavljanje i održavanje poslužitelja, Linux, Docker te Windows Server.', ikona: 'server' },
  { naziv: 'Programiranje', opis: 'C#, Python i web tehnologije, od sučelja do pozadine.', ikona: 'code-xml' },
  { naziv: 'Hardver i elektronika', opis: 'Sastavljanje računala i poslužitelja te testiranje elektroničkih modula i upravljača.', ikona: 'cpu' },
];

export const vescine = [
  // Podatkovne baze
  {
    naslov: 'Baze podataka',
    seznam: [
      { ime: 'MySQL', ikona: 'mysql', raven: 75, leta: '3+', opis: 'Dizajn shema, SQL upiti i optimizacija.' },
      { ime: 'PostgreSQL', ikona: 'postgresql', raven: 65, leta: '1+', opis: 'Relacijske baze, upiti i pogledi.' },
      { ime: 'MongoDB', ikona: 'mongodb', raven: 55, leta: '1+', opis: 'Dokumentne (NoSQL) baze i agregacije.' },
    ],
  },
  // Sistemi in orodja
  {
    naslov: 'Sustavi i alati',
    seznam: [
      { ime: 'Linux', ikona: 'linux', raven: 65, leta: '3+', opis: 'Rad u terminalu, upravljanje poslužiteljima i servisima.' },
      { ime: 'Docker', ikona: 'docker', raven: 50, leta: '1+', opis: 'Kontejneri za razvoj i postavljanje aplikacija.' },
      { ime: 'Windows Server', ikona: '', kratica: 'WS', raven: 50, leta: '1+', opis: 'Instalacija i konfiguracija poslužitelja.' },
      { ime: 'Git', ikona: 'git', raven: 65, leta: '2+', opis: 'Verzioniranje, grane i rad na GitHubu.' },
    ],
  },
  // Programiranje in splet
  {
    naslov: 'Programiranje i web',
    seznam: [
      { ime: 'C#', ikona: '', kratica: 'C#', raven: 65, leta: '2+', opis: 'Aplikacije u .NET-u i objektno programiranje.' },
      { ime: 'Python', ikona: 'python', raven: 60, leta: '2+', opis: 'Skripte, automatizacija i obrada podataka.' },
      { ime: 'REST API', ikona: '', kratica: 'API', raven: 55, leta: '1+', opis: 'Izrada i korištenje REST sučelja.' },
      { ime: 'HTML i CSS', ikona: 'html5', raven: 80, leta: '4+', opis: 'Responzivne i pregledne web stranice.' },
      { ime: 'JavaScript', ikona: 'javascript', raven: 65, leta: '3+', opis: 'Interaktivnost i rad s API-jima.' },
    ],
  },
];

// Jeziki
export const jeziki = [
  { jezik: 'Slovenski', raven: 'Materinski jezik', opis: 'Izvorni govornik, odlična usmena i pisana komunikacija.', zastava: '/flags/si.svg' },
  { jezik: 'Engleski', raven: 'Radno znanje', opis: 'Razumijevanje tehničke dokumentacije te osnovna usmena i pisana komunikacija na poslu.', zastava: '/flags/en.svg' },
  { jezik: 'Hrvatski', raven: 'Osnovno', opis: 'Osnovno razumijevanje i sporazumijevanje.', zastava: '/flags/hr.svg' },
];

// Projekti, kategorija je za filtre, slika ni obvezna
export const projekti = [
  {
    naslov: 'Osobni portfolio',
    kategorija: 'Web',
    leto: '2026',
    opis: 'Moja osobna web stranica s predstavljanjem, iskustvom i projektima. Statična, brza i bez vanjskih ovisnosti.',
    tehnologije: ['Astro', 'CSS', 'JavaScript'],
    koda: 'https://github.com/a-rizman',
    demo: '',
    slika: '/projects/portfolio.webp',
    ikona: 'globe',
  },
  {
    // TODO: zamenjaj z resničnim projektom
    naslov: 'Projekt na fakultetu',
    kategorija: 'Fakultet',
    leto: '2025',
    opis: 'Kratak opis projekta: koji problem rješava i koji je bio moj doprinos.',
    tehnologije: ['Java', 'MySQL'],
    koda: '',
    demo: '',
    slika: '',
    ikona: 'graduation-cap',
  },
];
