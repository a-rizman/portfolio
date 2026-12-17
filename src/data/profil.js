// vsa vsebina strani je tukaj, ostalo se zgradi samo

export const profil = {
  ime: 'Aleks',
  priimek: 'Rizman',
  vloga: 'Študent informatike, FERI',
  // TODO: spremeni mail na lastno domeno ko jo kupiš
  email: 'aleks.rizman@gmail.com',
  lokacija: 'Maribor, Slovenija',
  // TODO slika: daj jo v public/ in vpiši pot npr '/profil.webp'
  slika: '',
  // cv: pdf daj v public/cv/ in vpiši pot npr '/cv/Aleks-Rizman-CV.pdf', če je prazno ni gumba
  cv: '/cv/TestniCV.pdf',
  povzetek: [
    'Sem Aleks, študent 3. letnika Informatike in tehnologij komuniciranja na FERI v Mariboru. Zanimajo me podatkovne baze, informacijski sistemi in telekomunikacije.',
    'Najraje se lotim praktičnega dela, od SQL in NoSQL baz (MySQL, PostgreSQL, MongoDB) do Linuxa, Dockerja in programiranja v C#, Pythonu ter spletnih tehnologijah. Rad razumem, kako sistemi delujejo skupaj, in se sproti učim novih tehnologij.',
    'Ko ne programiram, se ukvarjam s 3D tiskom. Trenutno sem odprt za študentsko delo ali prakso v IT, kjer bi znanje prenesel v prakso in pridobil čim več izkušenj.',
  ],
};

export const povezave = [
  { ime: 'GitHub', uporabnik: 'a-rizman', url: 'https://github.com/a-rizman', ikona: 'github' },
  { ime: 'LinkedIn', uporabnik: 'aleks-rizman', url: 'https://www.linkedin.com/', ikona: 'linkedin' },
];

// Ikona: ime ikone iz lucide.dev ( 'graduation-cap', 'school', 'briefcase-business', 'laptop')
export const izobrazba = [
  {
    // Fakulteta
    naziv: 'Dodiplomski študij Informatike in tehnologij komuniciranja (VS)',
    ustanova: 'Fakulteta za elektrotehniko, računalništvo in informatiko, UM',
    kraj: 'Maribor',
    od: 'Okt 2024',
    do: 'Sedaj',
    opis: 'Visokošolski strokovni študij, trenutno 3. letnik na smeri Sistemska podpora informatiki in tehnologijam komuniciranja. Usmeritev pokriva operacijske sisteme, strežnike, računalniška omrežja in podatkovne baze.',
    oznake: ['sistemska podpora', 'strežniki', 'omrežja', 'podatkovne baze'],
    ikona: 'graduation-cap',
    logo: '',
  },
  {
    // Srednja šola
    naziv: 'Tehnik Računalništva',
    ustanova: 'Elektro in računalniška šola',
    kraj: 'Ptuj',
    od: 'Sep 2020',
    do: 'Jun 2024',
    opis: 'Srednješolsko izobraževanje na področju računalništva. Program je pokrival operacijske sisteme (Linux), podatkovne baze (MySQL), spletne tehnologije (HTML, CSS, JavaScript) in osnove programiranja v C++.',
    oznake: ['Linux', 'MySQL', 'spletne tehnologije', 'C++'],
    ikona: 'school',
    logo: '',
  },
];

export const izkusnje = [
  // Emitter Electronics
  {
    naziv: 'Asistent pri sestavljanju in testiranju elektronike',
    podjetje: 'Emitter Electronics',
    kraj: 'Maribor',
    od: 'Jul 2024',
    do: 'Avg 2026',
    opis: 'Študentsko delo (800+ ur), osredotočeno na praktično elektroniko in testiranje. Pregledoval, sestavljal in testiral sem elektronske module in krmilne enote za gasilska in specialna vozila ter druge elektronske krmilnike in komponente.',
    oznake: ['elektronika', 'testiranje strojne opreme', 'kontrola kakovosti'],
    logo: '/logos/emitter.svg',
    ikona: 'briefcase-business',
  },
  // Trace IS
  {
    naziv: 'Praktikant na področju IT',
    podjetje: 'Trace Solutions',
    kraj: 'Ormož',
    od: 'Maj 2023',
    do: 'Jun 2023',
    opis: 'Srednješolska praksa, osredotočena na praktično IT delo. Sestavljal sem računalniško strojno opremo in strežnik, nameščal in konfiguriral Windows ter Windows Server in urejal spletno stran.',
    oznake: ['računalniška strojna oprema', 'Windows', 'Windows Server', 'urejanje spletnih strani', 'WordPress'],
    logo: '/logos/traceis.svg',
    ikona: 'briefcase-business',
  },
];

// Področja pod veščinami
export const podrocja = [
  { naziv: 'Podatkovne baze', opis: 'Delo z relacijskimi in NoSQL bazami (MySQL, PostgreSQL, MongoDB), od načrtovanja shem do poizvedb.', ikona: 'database' },
  { naziv: 'Linux in strežniki', opis: 'Postavitev in vzdrževanje strežnikov, Linux, Docker ter Windows Server.', ikona: 'server' },
  { naziv: 'Programiranje', opis: 'C#, Python in spletne tehnologije, od vmesnika do zaledja.', ikona: 'code-xml' },
  { naziv: 'Strojna oprema in elektronika', opis: 'Sestavljanje računalnikov in strežnikov ter testiranje elektronskih modulov in krmilnikov.', ikona: 'cpu' },
];

export const vescine = [
  // Podatkovne baze
  {
    naslov: 'Podatkovne baze',
    seznam: [
      { ime: 'MySQL', ikona: 'mysql', raven: 75, leta: '3+', opis: 'Načrtovanje shem, SQL poizvedbe in optimizacija.' },
      { ime: 'PostgreSQL', ikona: 'postgresql', raven: 65, leta: '1+', opis: 'Relacijske baze, poizvedbe in pogledi.' },
      { ime: 'MongoDB', ikona: 'mongodb', raven: 55, leta: '1+', opis: 'Dokumentne (NoSQL) baze in agregacije.' },
    ],
  },
  // Sistemi in orodja
  {
    naslov: 'Sistemi in orodja',
    seznam: [
      { ime: 'Linux', ikona: 'linux', raven: 65, leta: '3+', opis: 'Delo v terminalu, upravljanje strežnikov in storitev.' },
      { ime: 'Docker', ikona: 'docker', raven: 50, leta: '1+', opis: 'Kontejnerji za razvoj in postavitev aplikacij.' },
      { ime: 'Windows Server', ikona: '', kratica: 'WS', raven: 50, leta: '1+', opis: 'Namestitev in konfiguracija strežnika.' },
      { ime: 'Git', ikona: 'git', raven: 65, leta: '2+', opis: 'Verzioniranje, veje in delo na GitHubu.' },
    ],
  },
  // Programiranje in splet
  {
    naslov: 'Programiranje in splet',
    seznam: [
      { ime: 'C#', ikona: '', kratica: 'C#', raven: 65, leta: '2+', opis: 'Aplikacije v .NET in objektno programiranje.' },
      { ime: 'Python', ikona: 'python', raven: 60, leta: '2+', opis: 'Skripte, avtomatizacija in obdelava podatkov.' },
      { ime: 'REST API', ikona: '', kratica: 'API', raven: 55, leta: '1+', opis: 'Izdelava in uporaba REST vmesnikov.' },
      { ime: 'HTML in CSS', ikona: 'html5', raven: 80, leta: '4+', opis: 'Odzivne in pregledne spletne strani.' },
      { ime: 'JavaScript', ikona: 'javascript', raven: 65, leta: '3+', opis: 'Interaktivnost in delo z API-ji.' },
    ],
  },
];

// Jeziki
export const jeziki = [
  { jezik: 'Slovenščina', raven: 'Materni jezik', opis: 'Naravni govorec, odlično ustno in pisno sporazumevanje.', kratica: 'SL', zastava: '/flags/si.svg', },
  { jezik: 'Angleščina', raven: 'Delovno znanje', opis: 'Razumevanje tehnične dokumentacije ter osnovno ustno in pisno sporazumevanje pri delu.', kratica: 'EN', zastava: '/flags/en.svg', },
  { jezik: 'Hrvaščina', raven: 'Osnovno', opis: 'Osnovno razumevanje in sporazumevanje.', kratica: 'HR', zastava: '/flags/hr.svg', },
];

// Projekti, kategorija je za filtre, slika ni obvezna
export const projekti = [
  {
    naslov: 'Osebni portfolio',
    kategorija: 'Splet',
    leto: '2026',
    opis: 'Moja osebna spletna stran s predstavitvijo, izkušnjami in projekti. Statična, hitra in brez zunanjih odvisnosti.',
    tehnologije: ['Astro', 'CSS', 'JavaScript'],
    koda: 'https://github.com/a-rizman',
    demo: '',
    slika: '/projects/portfolio.webp',
    ikona: 'globe',
  },
  {
    // TODO: zamenjaj z resničnim projektom
    naslov: 'Projekt pri faksu',
    kategorija: 'Faks',
    leto: '2025',
    opis: 'Kratek opis projekta: kakšen problem rešuje in kaj je bil tvoj prispevek.',
    tehnologije: ['Java', 'MySQL'],
    koda: '',
    demo: '',
    slika: '',
    ikona: 'graduation-cap',
  },
];
