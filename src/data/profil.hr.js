// hrvaška verzija, ista oblika kot profil.js samo prevedena besedila
// mail, slika, cv in povezave se vzamejo iz profil.js

import { profil as sl, povezave } from './profil.js';

export { povezave };

export const profil = {
  ...sl,
  vloga: 'Student informatike, FERI',
  lokacija: 'Maribor, Slovenija',
  povzetek: [
    'Ja sam Aleks, student 3. godine studija informatike i komunikacijskih tehnologija na FERI-ju u Mariboru. Usmjeren sam na baze podataka, informacijske sustave i telekomunikacije.',
    'Najradije radim na konkretnim rješenjima – od SQL i NoSQL baza (MySQL, PostgreSQL, MongoDB) do Linuxa, Dockera, programiranja u C#-u i Pythonu te rada s web-tehnologijama. Zanima me kako pojedini dijelovi sustava funkcioniraju kao cjelina te usput usvajam nove tehnologije.',
    'U slobodno vrijeme bavim se 3D ispisom. Trenutno tražim studentski posao ili praksu u IT-u, gdje mogu praktičnim pristupom te razumijevanjem hardvera i softvera pridonijeti vašim projektima.',
  ],
};

export const izobrazba = [
  {
    // Fakulteta
    naziv: 'Preddiplomski stručni studij informatike i komunikacijskih tehnologija',
    ustanova: 'Fakultet elektrotehnike, računarstva i informatike, Sveučilište u Mariboru',
    kraj: 'Maribor',
    od: 'list. 2024.',
    do: 'danas',
    opis: 'Stručni studij, trenutno 3. godina na smjeru sistemska podrška informatici i komunikacijskim tehnologijama. Smjer obuhvaća operacijske sustave, poslužitelje, računalne mreže i baze podataka.',
    oznake: ['sistemska podrška', 'poslužitelji', 'mreže', 'baze podataka'],
    ikona: 'graduation-cap',
    logo: '',
  },
  {
    // Srednja šola
    naziv: 'Tehničar za računalstvo',
    ustanova: 'Elektrotehnička i računalna škola',
    kraj: 'Ptuj',
    od: 'ruj. 2020.',
    do: 'lip. 2024.',
    opis: 'Srednjoškolsko obrazovanje u području računalstva. Program je obuhvaćao operacijske sustave (Linux), baze podataka (MySQL), web-tehnologije (HTML, CSS, JavaScript) i osnove programiranja u C++-u.',
    oznake: ['Linux', 'MySQL', 'web-tehnologije', 'C++'],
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
    od: 'srp. 2024.',
    do: 'kol. 2026.',
    opis: 'Studentski posao (800+ sati) na serijskom sastavljanju i testiranju elektroničkih modula te upravljačkih jedinica za vatrogasna i specijalna vozila.',
    tocke: [
      'Sastavljanje i lemljenje elektroničkih komponenti na tiskane pločice prema nacrtu.',
      'Učitavanje unaprijed pripremljenog ugrađenog softvera (firmware) na jedinice.',
      'Vizualni pregled, kontrola kvalitete i funkcionalno testiranje prema uputama (multimetrom i na testnim stolovima).',
    ],
    oznake: ['elektronika', 'testiranje hardvera', 'kontrola kvalitete'],
    logo: '/logos/emitter.svg',
    ikona: 'briefcase-business',
  },
  // Trace IS
  {
    naziv: 'Praktikant u području IT-a',
    podjetje: 'Trace Solutions',
    kraj: 'Ormož',
    od: 'svi. 2023.',
    do: 'lip. 2023.',
    opis: 'Srednjoškolska praksa u području IT-a koja je obuhvaćala pripremu hardvera, instalaciju sustava i uređivanje web-stranice.',
    tocke: [
      'Sastavljanje računalnog hardvera i poslužitelja te sudjelovanje u ugradnji u poslužiteljski ormar (rack) zajedno s UPS-om.',
      'Instalacija operacijskih sustava Windows, Windows Server (prema uputama) i uredskih programa te osnovno podešavanje mreže.',
      'Uređivanje web-stranica i tekstova u sustavu WordPress, dodavanje slika te ažuriranje dodataka.',
    ],
    oznake: ['računalni hardver', 'Windows', 'Windows Server', 'uređivanje web stranica', 'WordPress'],
    logo: '/logos/traceis.svg',
    ikona: 'briefcase-business',
  },
];

// Področja pod veščinami
export const podrocja = [
  { naziv: 'Baze podataka', opis: 'Rad s relacijskim (SQL) i NoSQL bazama (MySQL, PostgreSQL, MongoDB), od dizajna sheme do upita.', ikona: 'database' },
  { naziv: 'Linux i poslužitelji', opis: 'Postavljanje i održavanje poslužitelja (Linux, Windows Server) te rad s kontejnerima (Docker).', ikona: 'server' },
  { naziv: 'Programiranje', opis: 'Razvoj u C#-u i Pythonu te rad s web-tehnologijama, od korisničkog sučelja do pozadinskog dijela.', ikona: 'code-xml' },
  { naziv: 'Hardver i elektronika', opis: 'Sastavljanje računala i poslužitelja, lemljenje komponenti te testiranje elektroničkih modula i upravljača.', ikona: 'cpu' },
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
  { jezik: 'Slovenski', raven: 'Materinski jezik', opis: 'Odlična usmena i pisana komunikacija.', zastava: '/flags/si.svg' },
  { jezik: 'Engleski', raven: 'B1', opis: 'Razumijevanje tehničke dokumentacije te osnovna usmena i pisana komunikacija na poslu.', zastava: '/flags/en.svg' },
  { jezik: 'Hrvatski', raven: 'A2', opis: 'Razumijevanje svakodnevnog govora i jednostavno sporazumijevanje.', zastava: '/flags/hr.svg' },
];

// Projekti, kategorija je za filtre, slika ni obvezna
export const projekti = [
  {
    naslov: 'Osobni portfolio',
    kategorija: 'Web',
    leto: '2026',
    opis: 'Moja osobna web-stranica koja predstavlja moj profil, iskustvo i projekte. Statična, brza i bez nepotrebnih vanjskih knjižnica u pregledniku.',
    tehnologije: ['Astro', 'CSS', 'JavaScript'],
    koda: 'https://github.com/a-rizman',
    demo: '',
    slika: '/projects/portfolio.webp',
    ikona: 'globe',
  },
];
