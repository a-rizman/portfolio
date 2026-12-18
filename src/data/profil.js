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
  // cv: pdf daj v public/cv/ in vpiši pot npr '/cv/Aleks-CV.pdf', če je prazno ni gumba
  cv: '',
  povzetek: [
    'Sem Aleks, študent 3. letnika informatike in tehnologij komuniciranja na FERI v Mariboru. Osredotočam se na podatkovne baze, informacijske sisteme in telekomunikacije.',
    'Najbolj me veseli delo na konkretnih rešitvah – od SQL in NoSQL baz (MySQL, PostgreSQL, MongoDB) do Linuxa, Dockerja, programiranja v jezikih C# in Python ter dela s spletnimi tehnologijami. Zanima me, kako posamezni deli sistema delujejo kot celota, pri tem pa sproti osvajam nove tehnologije.',
  'V prostem času se ukvarjam s 3D tiskom. Trenutno iščem študentsko delo ali prakso na področju IT, kjer lahko s praktičnim pristopom ter razumevanjem strojne in programske opreme prispevam k vašim projektom.',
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
    naziv: 'Dodiplomski študij informatike in tehnologij komuniciranja (VS)',
    ustanova: 'Fakulteta za elektrotehniko, računalništvo in informatiko, UM',
    kraj: 'Maribor',
    od: 'okt. 2024',
    do: 'sedaj',
    opis: 'Visokošolski strokovni študij, trenutno 3. letnik na smeri sistemska podpora informatiki in tehnologijam komuniciranja. Usmeritev obsega operacijske sisteme, strežnike, računalniška omrežja in podatkovne baze.',
    oznake: ['sistemska podpora', 'strežniki', 'omrežja', 'podatkovne baze'],
    ikona: 'graduation-cap',
    logo: '',
  },
  {
    // Srednja šola
    naziv: 'Tehnik računalništva',
    ustanova: 'Elektro in računalniška šola',
    kraj: 'Ptuj',
    od: 'sept. 2020',
    do: 'jun. 2024',
    opis: 'Srednješolsko izobraževanje na področju računalništva. Program je vključeval operacijske sisteme (Linux), podatkovne baze (MySQL), spletne tehnologije (HTML, CSS, JavaScript) in osnove programiranja v jeziku C++.',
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
    od: 'jul. 2024',
    do: 'avg. 2026',
    opis: 'Študentsko delo (800+ ur) pri serijskem sestavljanju in testiranju elektronskih modulov ter krmilnih enot za gasilska in specialna vozila.',
    // tocke pod opisom
    tocke: [
      'Sestavljanje in spajkanje elektronskih komponent na vezja po načrtu.',
      'Nalaganje vnaprej pripravljene vdelane programske opreme (firmware) na enote.',
      'Vizualni pregled, kontrola kakovosti in funkcionalno testiranje po navodilih z multimetrom in na testnih mizah.',
    ],
    oznake: ['elektronika', 'testiranje strojne opreme', 'kontrola kakovosti'],
    logo: '/logos/emitter.svg',
    ikona: 'briefcase-business',
  },
  // Trace IS
  {
    naziv: 'Praktikant na področju IT',
    podjetje: 'Trace Solutions',
    kraj: 'Ormož',
    od: 'maj 2023',
    do: 'jun. 2023',
    opis: 'Srednješolska praksa na področju IT, ki je zajemala pripravo strojne opreme, nameščanje sistemov in urejanje spletne strani.',
    tocke: [
      'Sestavljanje računalniške strojne opreme in strežnika ter sodelovanje pri namestitvi v strežniško omaro (rack) skupaj z enoto UPS.',
      'Nameščanje operacijskih sistemov Windows, Windows Server (po navodilih) in pisarniških programov ter osnovna nastavitev omrežja.',
      'Urejanje spletnih strani in besedil v sistemu WordPress, dodajanje slik ter posodabljanje vtičnikov.',
    ],
    oznake: ['računalniška strojna oprema', 'Windows', 'Windows Server', 'urejanje spletnih strani', 'WordPress'],
    logo: '/logos/traceis.svg',
    ikona: 'briefcase-business',
  },
];

// Področja pod veščinami
export const podrocja = [
  { naziv: 'Podatkovne baze', opis: 'Delo z relacijskimi (SQL) in NoSQL bazami (MySQL, PostgreSQL, MongoDB), od načrtovanja shem do poizvedb.', ikona: 'database' },
  { naziv: 'Linux in strežniki', opis: 'Postavitev in upravljanje strežnikov (Linux, Windows Server) ter delo s kontejnerji (Docker).', ikona: 'server' },
  { naziv: 'Programiranje', opis: 'Razvoj v jezikih C# in Python ter delo s spletnimi tehnologijami, od vmesnika do zaledja.', ikona: 'code-xml' },
  { naziv: 'Strojna oprema in elektronika', opis: 'Sestavljanje računalnikov in strežnikov, spajkanje komponent ter testiranje elektronskih modulov in krmilnikov.', ikona: 'cpu' },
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
  { jezik: 'Slovenščina', raven: 'Materni jezik', opis: 'Odlično ustno in pisno sporazumevanje.', zastava: '/flags/si.svg' },
  { jezik: 'Angleščina', raven: 'B1', opis: 'Razumevanje tehnične dokumentacije ter osnovno ustno in pisno sporazumevanje pri delu.', zastava: '/flags/en.svg' },
  { jezik: 'Hrvaščina', raven: 'A2', opis: 'Razumevanje vsakdanjega govora in preprosto sporazumevanje.', zastava: '/flags/hr.svg' },
];

// Projekti, kategorija je za filtre (lahko si jo izmislis), slika ni obvezna
export const projekti = [
  {
    naslov: 'Osebni portfolio',
    kategorija: 'Splet',
    leto: '2026',
    opis: 'Moja osebna spletna stran s predstavitvijo, izkušnjami in projekti. Statična, hitra in z minimalnim JavaScriptom brez zunanjih knjižnic v brskalniku.',
    tehnologije: ['Astro', 'CSS', 'JavaScript'],
    koda: 'https://github.com/a-rizman/portfolio',
    demo: '',
    slika: '/projects/portfolio.webp',
    ikona: 'globe',
  },
];
